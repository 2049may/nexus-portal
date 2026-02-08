import prisma from '../../client';
import userMapper from './user.mapper';
import HttpException from '../http_exception/http-exception.model';

export const getAllUsers = async () => {
  const usersCount = await prisma.user.count();
  console.log("recherche des users");
  const users = await prisma.user.findMany({
    orderBy: {
      created_at: 'desc',
    },
  });

  return {
    users: users.map((user: any) => userMapper(user)),
    usersCount,
  };
};

export const getUserById = async (id: number) => {
  const existingUser = await prisma.user.findUnique({
    where: { id },
    include: {
      student: true,
      teacher: true
    }
  });

  if (!existingUser) {
    throw new HttpException(404, {});
  }

  return {
      user: existingUser
    };
};

export const createUser = async (user: any) => {
  const { first_name, last_name, personal_email, school_email, password, type } = user;

  if (!first_name) {
    throw new HttpException(422, { errors: { first_name: ["can't be blank"] } });
  }

  if (!last_name) {
    throw new HttpException(422, { errors: { last_name: ["can't be blank"] } });
  }

  if (!personal_email) {
    throw new HttpException(422, { errors: { personal_email: ["can't be blank"] } });
  }

  if (!school_email) {
    throw new HttpException(422, { errors: { school_email: ["can't be blank"] } });
  }

  if (!password) {
    throw new HttpException(422, { errors: { password: ["can't be blank"] } });
  }


  const existingPersonalEmail = await prisma.user.findUnique({
    where: {
      personal_email,
    }
  });

  if (existingPersonalEmail) {
    throw new HttpException(422, { errors: { personal_email: ['must be unique'] } });
  }

  const {
    ...createdUser
  } = await prisma.user.create({
    data: {
      first_name, 
      last_name, 
      personal_email, 
      school_email, 
      password, 
      type
    }
  });

  return userMapper(createdUser);
};

export const deleteUser = async (id: number) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      id,
    },
  });

  if (!existingUser) {
    throw new HttpException(404, {});
  }

  await prisma.user.delete({
    where: {
      id,
    },
  });
};

export const updateUser = async (user: any, id: number) => {

  const existingUser = await prisma.user.findFirst({
    where: {
      id,
    },
  });

  if (!existingUser) {
    console.log('pas de user')
    throw new HttpException(404, {});
  }
  console.log(existingUser)
  const updatedUser = await prisma.user.update({
    where: {
      id,
    },
    data: {
      ...(user.first_name ? { first_name: user.first_name } : {}),
      ...(user.last_name ? { last_name: user.last_name } : {}),
      ...(user.personal_email ? { personal_email: user.personal_email } : {}),
      ...(user.school_email ? { school_email: user.school_email } : {}),
      ...(user.password ? { password: user.password } : {}),
      ...(user.type ? { type: user.type } : {}),
      updated_at: new Date(),
    },
  });

  return userMapper(updatedUser, id);
};