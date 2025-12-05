import { PrismaClient, Prisma } from './generated/client'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter: pool })

const userData: Prisma.UserCreateInput[] = [
  {
    first_name: 'Willy',
    last_name: 'Alaprod',
    personal_email: 'maire2paname@gmail.com',
    school_email: 'willy.alaprod@etu.univ-lyon1.fr',
    password: 'maire2paname',
    type: 'Student',
  },
  {
    first_name: 'Alice',
    last_name: 'Berger',
    personal_email: 'alice@prisma.io',
    school_email: 'alice.berger@etu.univ-lyon1.fr',
    password: '123azerty',
    written_annotations: {
      create: [
        {
          content: 'Maire de la ville de Paris',
          recipient_id: 1
        },
      ],
    },
    type: 'Student'
  },
  {
    first_name: 'Rayan',
    last_name: 'Cerfia',
    personal_email: 'rayan@prisma.io',
    school_email: 'rayan.cerfia@etu.univ-lyon1.fr',
    password: '123azerty',
    type: 'Student'
  }
]

const studentData: Prisma.StudentCreateInput[] = [
  {
    high_school: 'Louis le grand',
    diploma: 'Baccalauréat Général, spécialités : Mathématiques, Physique-Chimie, options : Mathématiques Expertes',
    is_representative: true,
    user: {
      connect: {
        school_email:'willy.alaprod@etu.univ-lyon1.fr'
      }
    },
    // studentHalfGroups: {
    //   create: [
    //     {
    //       name: 'RA1A',
    //       halfGroup_id: 1,
    //       semester_id: 5
    //     },
    //   ],
    // },
  },
]

const teacherData: Prisma.TeacherCreateInput[] = [
  {
    phone: '0669696969',
    user: {
      connect: {
        school_email:'rayan.cerfia@etu.univ-lyon1.fr'
      }
    }
  },
]


const halfGroupData: Prisma.HalfGroupCreateInput [] = [
  {
    name: "RA1A",
    class:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "RA1B",
    class:{
      connect:{
        id:1
      }
    }
  },
]

const SemesterData: Prisma.SemesterCreateInput [] = [
  {
    name: "Semestre 1"
  },
  {
    name: "Semestre 2"
  },
  {
    name: "Semestre 3"
  },
  {
    name: "Semestre 4"
  },
  {
    name: "Semestre 5"
  },
  {
    name: "Semestre 6"
  },
]

const studentHalfGroupData: Prisma.StudentHalfGroupCreateInput[] = [
  {
    name: "RA1A",
    student:{
      connect:{
        id:1
      }
    },
    semester:{
      connect:{
        id:5
      }
    },
    halfGroup:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "RA1A",
    student:{
      connect:{
        id:1
      }
    },
    semester:{
      connect:{
        id:6
      }
    },
    halfGroup:{
      connect:{
        id:1
      }
    }
  },
]

const classData: Prisma.ClassCreateInput [] = [
  {
    name: "RA1",
    specialization: {
      connect: {
        code: "RA"
      }
    },
    promotion: {
      connect: {
        id:1
      }
    }
  }
]

const specializationData: Prisma.SpecializationCreateInput[] = [
  {
    name: "Réalisation d'applications",
    code: "RA",
    department:{
      connect:{
        code:"INFO"
      }
    }
  },
  {
    name: "Administration, gestion et exploitation des données ",
    code: "AGED",
    department:{
      connect:{
        code:"INFO"
      }
    }
  },
  {
    name: "Intégration d'applications et management du système d'information ",
    code: "IAMSI",
    department:{
      connect:{
        code:"INFO"
      }
    }
  },
  {
    name: "Déploiement d'applications communicantes et sécurisées ",
    code: "DACS",
    department:{
      connect:{
        code:"INFO"
      }
    }
  },
]

const demartmentData: Prisma.DepartmentCreateInput[] = [
  {
    name: "Informatique",
    code: "INFO",
    address: "1 rue de la Technologie 69622 Villeurbanne Cedex"
  },
]

const promotionData: Prisma.PromotionCreateInput[] = [
  {
    name: "INFO3RA 2025-2026",
    diploma: "BUT Informatique",
    start_date: new Date('2025-09-01'),
    end_date: new Date('2026-08-31'),
    department:{
      connect:{
        code: "INFO"
      }
    }
  },
]

// const teacherData: Prisma.TeacherCreateInput[] = [
//   {
//   },
// ]

async function main() {
  console.log(`Start seeding ...`)

  console.log(`Users : `)
  for (const u of userData) {
    const user = await prisma.user.create({
      data: u,
    })
    console.log(`Created user with id: ${user.id}`)
  }

  console.log(`Students : `)
  for (const s of studentData) {
    const student = await prisma.student.create({
      data: s,
    })
    console.log(`Created student with id: ${student.id}`)
  }

  console.log(`Teachers : `)
  for (const t of teacherData) {
    const teacher = await prisma.teacher.create({
      data: t,
    })
    console.log(`Created teacher with id: ${teacher.id}`)
  }

  console.log(`Department : `)
  for (const d of demartmentData) {
    const department = await prisma.department.create({
      data: d,
    })
    console.log(`Created department with id: ${department.id}`)
  }

  console.log(`Specializations : `)
  for (const s of specializationData) {
    const specialization = await prisma.specialization.create({
      data: s,
    })
    console.log(`Created specialization with id: ${specialization.id}`)
  }

  console.log(`Promotions : `)
  for (const p of promotionData) {
    const promotion = await prisma.promotion.create({
      data: p,
    })
    console.log(`Created promotion with id: ${promotion.id}`)
  }

  console.log(`Classes : `)
  for (const c of classData) {
    const classe = await prisma.class.create({
      data: c,
    })
    console.log(`Created class with id: ${classe.id}`)
  }

  console.log(`HalfGroups : `)
  for (const h of halfGroupData) {
    const halfGroup = await prisma.halfGroup.create({
      data: h,
    })
    console.log(`Created halfGroup with id: ${halfGroup.id}`)
  }

  console.log(`Semesters : `)
  for (const s of SemesterData) {
    const semester = await prisma.semester.create({
      data: s,
    })
    console.log(`Created semester with id: ${semester.id}`)
  }

  console.log(`studentHalfGroups : `)
  for (const s of studentHalfGroupData) {
    const studentHalfGroup = await prisma.studentHalfGroup.create({
      data: s,
    })
    console.log(`Created studentHalfGroup with id: ${studentHalfGroup.id}`)
  }

  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })