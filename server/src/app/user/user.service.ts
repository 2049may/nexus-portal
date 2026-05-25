import prisma from '../../client';
import userMapper from './user.mapper';
import HttpException from '../http_exception/http-exception.model';
import { User, UserType } from '../../../db/generated/client';

const assignRoleByUserType = async (userId: number, userType: UserType) => {
  const roleName = ({
    [UserType.Student]: 'Étudiant',
    [UserType.Teacher]: 'Enseignant',
    [UserType.RespPeda]: 'Resp. pédagogique',
    [UserType.Secretariat]: 'Secrétariat',
    [UserType.Admin]: 'Admin',
    [UserType.Direction]: 'Direction',
  } as Record<UserType, string>)[userType];
  
  let role = await prisma.role.findFirst({
    where: { name: roleName },
  });

  if (!role) {
    role = await prisma.role.create({
      data: { name: roleName },
    });
  }

  const existingUserRole = await prisma.user.findUnique({
    where: { id: userId },
    include: { roles: true },
  });

  const hasRole = existingUserRole?.roles.some(r => r.id === role!.id);
  
  if (!hasRole) {
    await prisma.user.update({
      where: { id: userId },
      data: {
        roles: {
          connect: { id: role.id },
        },
      },
    });
  }
};

export const getAllUsers = async () => {
  const usersCount = await prisma.user.count();

  const allUsers = await prisma.user.findMany({
    include: { roles: true },
  });

  for (const user of allUsers) {
    if (user.roles.length === 0) {
      await assignRoleByUserType(user.id, user.type as UserType);
    }
  }

  const users = await prisma.user.findMany({
    orderBy: {
      created_at: 'desc',
    },
    include: {
      student: true,
      teacher: true,
      roles: {
        include: {
          permissions: true,
        },
      },
    },
  });

  return {
    users: users.map((user: User) => userMapper(user)),
    usersCount,
  };
};

export const getUserById = async (id: number) => {
  let existingUser = await prisma.user.findUnique({
    where: { id },
    include: {
      student: true,
      teacher: true,
      roles: {
        include: {
          permissions: true,
        },
      },
      permissions: true,
    },
  });

  if (!existingUser) {
    throw new HttpException(404, { message: 'User not found' });
  }

  if (existingUser.roles.length === 0) {
    await assignRoleByUserType(existingUser.id, existingUser.type as UserType);
    
    existingUser = await prisma.user.findUnique({
      where: { id },
      include: {
        student: true,
        teacher: true,
        roles: {
          include: {
            permissions: true,
          },
        },
        permissions: true,
      },
    })!;
  }

  return userMapper(existingUser);
};

/**
 * Créer user manuellement (non-OAuth), pour resp pedagogique ou admin etc
 * Users OAuth créés via auth.service.ts
 */
export const createUser = async (user: User & { student_code?: string }) => {
  const {
    first_name,
    last_name,
    personal_email,
    school_email,
    type,
    gitlab_id
  } = user;

  if (!first_name) {
    throw new HttpException(422, { errors: { first_name: ["can't be blank"] } });
  }

  if (!last_name) {
    throw new HttpException(422, { errors: { last_name: ["can't be blank"] } });
  }

  if (!school_email) {
    throw new HttpException(422, { errors: { school_email: ["can't be blank"] } });
  }

  if (personal_email) {
    const existingPersonalEmail = await prisma.user.findUnique({
      where: { personal_email },
    });
    if (existingPersonalEmail) {
      throw new HttpException(422, { errors: { personal_email: ['must be unique'] } });
    }
  }

  const existingSchoolEmail = await prisma.user.findUnique({
    where: {
      school_email,
    },
  });

  if (existingSchoolEmail) {
    throw new HttpException(422, { errors: { school_email: ['must be unique'] } });
  }

  if (gitlab_id) {
    const existingGitLabId = await prisma.user.findUnique({
      where: {
        gitlab_id,
      },
    });

    if (existingGitLabId) {
      throw new HttpException(422, { errors: { gitlab_id: ['must be unique'] } });
    }
  }

  const createdUser = await prisma.user.create({
    data: {
      gitlab_id: gitlab_id,
      first_name,
      last_name,
      username: user.username,
      personal_email,
      school_email,
      type: type || UserType.Student,
      ...(type == UserType.Student && user.student_code && {
        student: {
          create: {
            student_code: user.student_code,
            is_representative: false,
          },
        },
      }),
      ...(type == UserType.Teacher && {
        teacher: {
          create: {},
        },
      }),
    },
    include: {
      student: true,
      teacher: true,
    },
  });

  await assignRoleByUserType(createdUser.id, type || UserType.Student);

  const createdUserWithRoles = await prisma.user.findUnique({
    where: { id: createdUser.id },
    include: {
      student: true,
      teacher: true,
      roles: {
        include: {
          permissions: true,
        },
      },
    },
  });

  return userMapper(createdUserWithRoles!);
};

const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
};

export const importUsersFromCSV = async (csvContent: string) => {
  const lines = csvContent.split('\n').map(l => l.trim()).filter(Boolean);

  if (lines.length < 2) {
    throw new HttpException(422, { message: 'Le CSV doit contenir un en-tête et au moins une ligne de données.' });
  }

  const headers = parseCSVLine(lines[0]);
  const required = ['first_name', 'last_name', 'username', 'school_email', 'type'];
  const missing = required.filter(h => !headers.includes(h));
  if (missing.length > 0) {
    throw new HttpException(422, { message: `Colonnes manquantes: ${missing.join(', ')}` });
  }

  const results: {
    success: number;
    failed: number;
    errors: { row: number; message: string }[];
  } = { success: 0, failed: 0, errors: [] };

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => { row[h] = values[idx] ?? ''; });

    try {
      const types = row['type'].split('|').map(t => t.trim()).filter(Boolean) as UserType[];
      const primaryType = types[0] || UserType.Student;

      const created = await createUser({
        first_name: row['first_name'],
        last_name: row['last_name'],
        username: row['username'],
        school_email: row['school_email'],
        personal_email: row['personal_email'] || undefined,
        type: primaryType,
        student_code: row['student_code'] || undefined,
      } as any);

      for (const extraType of types.slice(1)) {
        await assignRoleByUserType(created.id, extraType);
      }

      results.success++;
    } catch (err: any) {
      results.failed++;
      const errorMsg = err.body?.errors
        ? Object.entries(err.body.errors).map(([k, v]) => `${k}: ${(v as string[]).join(', ')}`).join('; ')
        : err.body?.message || err.message || 'Erreur inconnue';
      results.errors.push({ row: i, message: errorMsg });
    }
  }

  return results;
};

export const deleteUser = async (id: number) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id,
    },
  });

  if (!existingUser) {
    throw new HttpException(404, { message: 'User not found' });
  }

  await prisma.user.delete({
    where: {
      id,
    },
  });
};

export const updateUser = async (user: User, id: number) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id,
    },
  });

  if (!existingUser) {
    throw new HttpException(404, { message: 'User not found' });
  }

  if (user.personal_email && user.personal_email != existingUser.personal_email) {
    const emailExists = await prisma.user.findUnique({
      where: { personal_email: user.personal_email },
    });

    if (emailExists) {
      throw new HttpException(422, { errors: { personal_email: ['must be unique'] } });
    }
  }

  if (user.school_email && user.school_email != existingUser.school_email) {
    const emailExists = await prisma.user.findUnique({
      where: { school_email: user.school_email },
    });

    if (emailExists) {
      throw new HttpException(422, { errors: { school_email: ['must be unique'] } });
    }
  }

  const updatedUser = await prisma.user.update({
    where: {
      id,
    },
    data: {
      ...(user.first_name && { first_name: user.first_name }),
      ...(user.last_name && { last_name: user.last_name }),
      ...(user.personal_email && { personal_email: user.personal_email }),
      ...(user.school_email && { school_email: user.school_email }),
      ...(user.avatar_url != undefined && { avatar_url: user.avatar_url }),
      ...(user.type && { type: user.type }),
      updated_at: new Date(),
    },
    include: {
      student: true,
      teacher: true,
    },
  });

  return userMapper(updatedUser);
};
