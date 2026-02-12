import { connect } from 'node:http2'
import { PrismaClient, Prisma, AlertType } from './generated/client'
import { PrismaPg } from '@prisma/adapter-pg'

const pool = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter: pool })

const userData: Prisma.UserCreateInput[] = [
  {
    first_name: 'Mayssa',
    last_name: 'Lakhal',
    username: 'p2308653',
    school_email: 'mayssa.lakhal@etu.univ-lyon1.fr',
    type: 'Student',
  },
  {
    first_name: 'Willy',
    last_name: 'Alaprod',
    username: 'p2306986',
    personal_email: 'maire2paname@gmail.com',
    school_email: 'willy.alaprod@etu.univ-lyon1.fr',
    gitlab_id: 123456,
    type: 'Student',
  },
  {
    first_name: 'Feyza',
    last_name: 'Tinasteppe',
    username: 'p2306987',
    personal_email: 'feyza.tinasteppe@gmail.com',
    gitlab_id: 654321,
    school_email: 'feyza.tinasteppe@etu.univ-smb.fr',
    type: 'Student',
  },
  {
    first_name: 'Alice',
    last_name: 'Berger',
    username: 'p2306988',
    personal_email: 'alice@prisma.io',
    school_email: 'alice.berger@etu.univ-lyon1.fr',
    gitlab_id: 111222,
    type: 'Student'
  },
  {
    first_name: 'Rayan',
    last_name: 'Cerfia',
    username: 'rayan.cerfia',
    personal_email: 'rayan@prisma.io',
    school_email: 'rayan.cerfia@etu.univ-lyon1.fr',
    gitlab_id: 333444,
    type: 'Teacher'
  }
]

const studentData: Prisma.StudentCreateInput[] = [
  {
    high_school: 'Arbez Carme',
    diploma: 'Baccalauréat Général, spécialités : Numérique et Sciences Informatiques, Mathématiques',
    is_representative: false,
    student_code: 'p2308653',
    user: {
      connect: {
        school_email: 'mayssa.lakhal@etu.univ-lyon1.fr',
      }
    }
  },
  {
    high_school: 'Louis le grand',
    diploma: 'Baccalauréat Général, spécialités : Mathématiques, Physique-Chimie, options : Mathématiques Expertes',
    is_representative: true,
    student_code: 'p2302844',
    user: {
      connect: {
        school_email: 'willy.alaprod@etu.univ-lyon1.fr',
      }
    },
  },
   {
    
     student_code: 'p2306987',
     high_school: 'Colbert',
     diploma: 'Baccalauréat Général, spécialités : HGGSP, HLP, NSI',
     is_representative: true,
     user: {
       connect: {
         school_email: 'feyza.tinasteppe@etu.univ-smb.fr'
       }
     },
   },
  {
    student_code: 'p2306988',
    high_school: 'Henri IV',
    diploma: 'Baccalauréat Général, spécialités : Numérique et Sciences Informatiques, Mathématiques, options : Mathématiques Expertes',
    is_representative: false,
    user: {
      connect: {
        school_email: 'alice.berger@etu.univ-lyon1.fr'
      }
    },
  }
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

const annotationData: Prisma.AnnotationCreateInput[] = [
  {
    content: 'Maire de la ville de Paris',
    recipient:{
      connect:{
        student_code: 'p2302844'
      }
    },
    author:{
      connect:{
        id: 3
      }
    },
  },
  {
    content: 'la goat',
    recipient: {
      connect: {
        student_code: 'p2308653'
      }
    },
    author: {
      connect: {
        id: 1
      }
    }
  },
  {
    content: 'meow',
    recipient: {
      connect: {
        student_code: 'p2308653'
      }
    },
    author: {
      connect: {
        id: 1
      }
    }
  }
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
    name: "Semestre 1",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:2
      }
    }
  },
  {
    name: "Semestre 2",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:2
      }
    }
  },
  {
    name: "Semestre 3",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:2
      }
    }
  },
  {
    name: "Semestre 4",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:2
      }
    }
  },
  {
    name: "Semestre 5",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "Semestre 6",
    hourly_amount: 200,
    promotion:{
      connect:{
        id:1
      }
    }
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
  },
  {
    name: "INFO1G1",
    promotion: {
      connect: {
        id:2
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
  {
    name: "INFO1 2025-2026",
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

const competencyData: Prisma.CompetencyCreateInput[] = [
  {
    name: "Réaliser",
    code: "C1",
    description: "Développer — c’est-à-dire concevoir, coder, tester et intégrer — une solution informatique pour un client.",
    specializations:{
      connect:{
        code:"RA"
      }
    }
  },
  {
    name: "Optimiser",
    code: "C2",
    description: "Proposer des applications informatiques optimisées en fonction de critères spécifiques : temps d’exécution, précision, consommation de ressources.",
    specializations:{
      connect:{
        code:"RA"
      }
    }
  },
  {
    name: "Administrer",
    code: "C3",
    description: "Installer, configurer, mettre à disposition, maintenir en conditions opérationnelles des infrastructures, des services et des réseaux et optimiser le système informatique d’une organisation"
  },
  {
    name: "Gérer",
    code: "C4",
    description: "Concevoir, gérer, administrer et exploiter les données de l’entreprise et mettre à disposition toutes les informations pour un bon pilotage de l’entreprise"
  },
  {
    name: "Conduire",
    code: "C5",
    description: "Satisfaire les besoins des utilisateurs au regard de la chaîne de valeur du client, organiser et piloter un projet informatique avec des méthodes classiques ou agiles"
  },
  {
    name: "Collaborer",
    code: "C6",
    description: "Acquérir, développer et exploiter les aptitudes nécessaires pour travailler efficacement dans une équipe informatique"
  },
]

// const specializationCompetencyData: Prisma.SpecializationCompetencyCreateInput[] = [
//   {
//     specialization:{
//       connect:{
//         code: "RA"
//       }
//     },
//     competency: {
//       connect: {
//         id: 1
//       }
//     }
//   },
//   {
//     specialization:{
//       connect:{
//         code: "RA"
//       }
//     },
//     competency: {
//       connect: {
//         id: 2
//       }
//     }
//   },
// ]

const classCompetencyData: Prisma.ClassCompetencyCreateInput[] = [
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 1
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 2
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 3
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 4
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 5
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 6
      }
    },
    semester:{
      connect:{
        id:1
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 1
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 2
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 3
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 4
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 5
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
  {
    class:{
      connect:{
        id:2
      }
    },
    competency:{
      connect:{
        id: 6
      }
    },
    semester:{
      connect:{
        id:2
      }
    }
  },
]

const companyData: Prisma.CompanyCreateInput[] = [
  {
    name: "Lidl",
    siret: "553 279 879 00672" ,
    business_sector: "supermarket",
    email: "contact@lidl.de",
    phone: "0469696969" ,
    adress: "22 rue Joseph Chapelle Lyon 69008 CEDEX" 
  },
]

const workExperienceData: Prisma.WorkExperienceCreateInput[] = [
  {
    type: "Stage",
    professional_tutor: "Kirkor Albert",
    position: "Manager rayon bazar",
    mission: "adapter logiciel interne",
    start_date: new Date('2025-04-14'),
    end_date: new Date('2025-06-30'),
    company:{
      connect:{
        id: 1
      }
    },
    student:{
      connect:{
        id: 1
      }
    },
    academic_tutor:{
      connect:{
        id: 1
      }
    } 
  },
]

const moduleTypeData: Prisma.ModuleTypeCreateInput[] = [
  {
    name:"Situation d'apprentissage et d'évaluation",
    diminutive: "sae",
  },
  {
    name:"Portfolio",
  },
  {
    name:"Ressource",
  },
]

const moduleData: Prisma.ModuleCreateInput[] = [
  {
    name:"Ressource R5.Real.10 : Nouveaux paradigmes de base de donnée",
    code: "R.Real.10",
  },
  {
    name:"Ressource R5.01 : Initiation au management d’une équipe de projet informatique",
    code: "R.01",
  },
  {
    name:"Ressource R5.02 : Projet personnel et professionnel",
    code: "R.02",
  },
]

const absenceData: Prisma.AbsenceCreateInput[] = [
  {
    date: new Date('2025-12-16T08:00Z'),
    is_justified: true,
    reason: "grève sncf",
    student:{
      connect:{
        id:1
      }
    },
    module:{
      connect:{
        id:1
      }
    },
    semester:{
      connect:{
        id:5
      }
    }
  },
  {
    date: new Date('2025-12-16T10:00Z'),
    is_justified: true,
    reason: "grève sncf",
    student:{
      connect:{
        id:1
      }
    },
    module:{
      connect:{
        id:1
      }
    },
    semester:{
      connect:{
        id:5
      }
    }
  },
]

const teachingUnitData: Prisma.TeachingUnitCreateInput[] = [
  {
    name: "Unité d'enseignement 1",
    code: "UE1",
    competency:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "Unité d'enseignement 2",
    code: "UE2",
    competency:{
      connect:{
        id:2
      }
    }
  },
  {
    name: "Unité d'enseignement 3",
    code: "UE3",
    competency:{
      connect:{
        id:3
      }
    }
  },
]

const averageMarkData: Prisma.AverageMarkCreateInput[] = [
  {
    value: 12.5,
    module:{
      connect:{
        id:1
      }
    },
    student:{
      connect:{
        id:1
      }
    },
    teacher:{
      connect:{
        id:1
      }
    },
  },
]

const averageMarkTeachingUnitData: Prisma.AverageMarkTeachingUnitCreateInput[] = [
  {
    coefficient: 2,
    averageMark:{
      connect:{
        id:1
      }
    },
    teachingUnit:{
      connect:{
        id:1
      }
    }
  },
]

const teacherClassModuleData: Prisma.TeacherClassModuleCreateInput[] = [
  {
    teacher:{
      connect:{
        id:1
      }
    },
    class:{
      connect:{
        id:1
      }
    },
    module:{
      connect:{
        id:1
      }
    }
  },
]

const roleData: Prisma.RoleCreateInput[] = [
  {
    name: "Responsable Pédagogique",
    users:{
      connect:{
        id:4
      }
    }
  },
  {
    name: "Secrétaire Pédagogique"
  },
]

const permissionData: Prisma.PermissionCreateInput[] = [
  {
    name: "Gestion campagnes",
    roles:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "Import données",
    roles:{
      connect:{
        id:2
      }
    },
    users:{
      connect:{
        id:4
      }
    }
  },
]

// const rolePermissionData: Prisma.RolePermissionCreateInput[] = [
//   {
//     role:{
//       connect:{
//         id: 1
//       }
//     },
//     permission:{
//       connect:{
//         id: 1
//       }
//     }
//   },
//   {
//     role:{
//       connect:{
//         id: 2
//       }
//     },
//     permission:{
//       connect:{
//         id: 2
//       }
//     }
//   },
// ]

// const userRoleData: Prisma.UserRoleCreateInput[] = [
//   {
//     user:{
//       connect:{
//         id: 3
//       }
//     },
//     role:{
//       connect:{
//         id: 1
//       }
//     }
//   },
// ]

// const userPermissionData: Prisma.UserPermissionCreateInput[] = [
//   {
//     user:{
//       connect:{
//         id: 3
//       }
//     },
//     permission:{
//       connect:{
//         id: 2
//       }
//     }
//   },
// ]

const alertData: Prisma.AlertCreateInput[] = [
  {
    message: "Concert de l2b à Chatelet",
    url: "https://l2b-concerts.fr",
    type: AlertType.Info,
    student:{
      connect:{
        id:1
      }
    }
  },
  {
    message: "Lock in !! 8 de moyenne t'abuses",
    url: "",
    type: AlertType.Warning,
    student:{
      connect:{
        id:1
      }
    }
  },
  {
    message: "Compétence C3 non validée, rendez-vous avec le responsable pédagogique obligatoire",
    url: "",
    type: AlertType.Critical,
    student:{
      connect:{
        id:1
      }
    },
  },
  {
    message: "Absence injustifiée",
    url: "",
    type: AlertType.Warning,
    student:{
      connect:{
        id:2
      }
    },
  }
]

const surveyData: Prisma.SurveyCreateInput[] = [
  {
    name: "Choix parcours",
    type: "Mandatory",
    limit_date: new Date("2026-06-30"),
    students:{
      connect: [{
        id:1
      },
      {
        id:2
      }]
    }
  },
  {
    name: "S4 à l'étranger",
    type: "Mandatory",
    limit_date: new Date("2026-06-30"),
    students:{
      connect:{
        id:1
      }
    }
  },
  {
    name: "Questionnaire confort salles de classe",
    type: "Optionnal",
    limit_date: new Date("2026-06-30"),
    students:{
      connect:[{
        id:1
      },
      {
        id:2
      }]
    }
  },
]
// refactor many2many

// const surveyStudentData: Prisma.SurveyStudentCreateInput[] = [
//   {
//     survey:{
//       connect:{
//         id:1
//       }
//     },
//     student:{
//       connect:{
//         id:1
//       }
//     },
    
//   },
// ]

const questionData: Prisma.QuestionCreateInput[] = [
  {
    label: "Quel parcours choisissez vous ?",
    type: "SingleChoice",
    survey:{
      connect:{
        id:1
      }
    }
  },
  {
    label: "Quel Dans quelles salles avez vous étudié ?",
    type: "MultiChoices",
    survey:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "A combien estimez vous votre confort dans les salles ?",
    type: "SingleChoice",
    survey:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "Avez vous des suggestions ?",
    type: "Free",
    survey:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "Souhaitez vous effectuer votre S4 à l'étranger ?",
    type: "SingleChoice",
    survey:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "Si oui, quels pays envisagez vous ?",
    type: "MultiChoices",
    survey:{
      connect:{
        id:2
      }
    }
  },
]

const optionData: Prisma.OptionCreateInput[] = [
  {
    label: "Parcours RA",
    question:{
      connect:{
        id:1
      }
    }
  },
  {
    label: "Parcours AGED",
    question:{
      connect:{
        id:1
      }
    }
  },
  {
    label: "Parcours DACS",
    question:{
      connect:{
        id:1
      }
    }
  },
  {
    label: "S1",
    question:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "S2",
    question:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "S3",
    question:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "S4",
    question:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "S5",
    question:{
      connect:{
        id:2
      }
    }
  },
  {
    label: "1",
    question:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "2",
    question:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "3",
    question:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "4",
    question:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "5",
    question:{
      connect:{
        id:3
      }
    }
  },
  {
    label: "Oui",
    question:{
      connect:{
        id:5
      }
    }
  },
  {
    label: "Non",
    question:{
      connect:{
        id:5
      }
    }
  },
  {
    label: "Royaume-Uni",
    question:{
      connect:{
        id:6
      }
    }
  },
  {
    label: "Irlande",
    question:{
      connect:{
        id:6
      }
    }
  },
  {
    label: "Pays-Bas",
    question:{
      connect:{
        id:6
      }
    }
  },
  {
    label: "Etats-Unis",
    question:{
      connect:{
        id:6
      }
    }
  },
  {
    label: "Singapour",
    question:{
      connect:{
        id:6
      }
    }
  },
  {
    label: "Taiwan",
    question:{
      connect:{
        id:6
      }
    }
  },
]

const responseData: Prisma.ResponseCreateInput[] = [
  {
    option:{
      connect:{
        id:1
      }
    },
    question:{
      connect:{
        id:1
      }
    },
    student:{
      connect:{
        id:1
      }
    }
  },
]

async function main() {
  console.log(`Start seeding ...`)

  console.log(`-----------------------------------------------------`)

  console.log(`Users : `)
  for (const u of userData) {
    const user = await prisma.user.create({
      data: u,
    })
    console.log(`Created user with id: ${user.id}`)
  }

  console.log(`-----------------------------------------------------`)

  console.log(`ModuleTypes : `)
  for (const mt of moduleTypeData) {
    const moduleType = await prisma.moduleType.create({
      data: mt,
    })
    console.log(`Created moduleType with id: ${moduleType.id}`)
  }

  console.log(`-----------------------------------------------------`)

  console.log(`Modules : `)
  for (const m of moduleData) {
    const module = await prisma.module.create({
      data: m,
    })
    console.log(`Created module with id: ${module.id}`)
  }

  console.log(`-----------------------------------------------------`)

  console.log(`Companies : `)
  for (const c of companyData) {
    const company = await prisma.company.create({
      data: c,
    })
    console.log(`Created company with id: ${company.id}`)
  }

    console.log(`-----------------------------------------------------`)
  
  console.log(`Department : `)
  for (const d of demartmentData) {
    const department = await prisma.department.create({
      data: d,
    })
    console.log(`Created department with id: ${department.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Specializations : `)
  for (const s of specializationData) {
    const specialization = await prisma.specialization.create({
      data: s,
    })
    console.log(`Created specialization with id: ${specialization.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Competencies : `)
  for (const c of competencyData) {
    const competency = await prisma.competency.create({
      data: c,
    })
    console.log(`Created competency with id: ${competency.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`TeachingUnits : `)
  for (const tu of teachingUnitData) {
    const teachingUnit = await prisma.teachingUnit.create({
      data: tu,
    })
    console.log(`Created teachingUnit with id: ${teachingUnit.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Students : `)
  for (const s of studentData) {
    const student = await prisma.student.create({
      data: s,
    })
    console.log(`Created student with id: ${student.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Surveys : `)
  for (const s of surveyData) {
    const survey = await prisma.survey.create({
      data: s,
    })
    console.log(`Created survey with id: ${survey.id}`)
  }

  // refactor many2many

  // console.log(`-----------------------------------------------------`)
  
  // console.log(`SurveyStudents : `)
  // for (const ss of surveyStudentData) {
  //   const surveyStudent = await prisma.surveyStudent.create({
  //     data: ss,
  //   })
  //   console.log(`Created surveyStudent with id: ${surveyStudent.id}`)
  // }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Questions : `)
  for (const q of questionData) {
    const question = await prisma.question.create({
      data: q,
    })
    console.log(`Created question with id: ${question.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Options : `)
  for (const o of optionData) {
    const option = await prisma.option.create({
      data: o,
    })
    console.log(`Created option with id: ${option.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Response : `)
  for (const r of responseData) {
    const response = await prisma.response.create({
      data: r,
    })
    console.log(`Created response with id: ${response.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Alerts : `)
  for (const a of alertData) {
    const alert = await prisma.alert.create({
      data: a,
    })
    console.log(`Created alert with id: ${alert.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Teachers : `)
  for (const t of teacherData) {
    const teacher = await prisma.teacher.create({
      data: t,
    })
    console.log(`Created teacher with id: ${teacher.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Annotations : `)
  for (const a of annotationData) {
    const annotation = await prisma.annotation.create({
      data: a,
    })
    console.log(`Created annotation with id: ${annotation.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`WorkExperiences : `)
  for (const we of workExperienceData) {
    const workExperience = await prisma.workExperience.create({
      data: we,
    })
    console.log(`Created WorkExperience with id: ${workExperience.id}`)
  }



  // console.log(`-----------------------------------------------------`)
  
  // console.log(`SpecializationCompetencies : `)
  // for (const s of specializationCompetencyData) {
  //   const specializationCompetency = await prisma.specializationCompetency.create({
  //     data: s,
  //   })
  //   console.log(`Created specializationCompetency with id: ${specializationCompetency.id}`)
  // }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Promotions : `)
  for (const p of promotionData) {
    const promotion = await prisma.promotion.create({
      data: p,
    })
    console.log(`Created promotion with id: ${promotion.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Classes : `)
  for (const c of classData) {
    const classe = await prisma.class.create({
      data: c,
    })
    console.log(`Created class with id: ${classe.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`HalfGroups : `)
  for (const h of halfGroupData) {
    const halfGroup = await prisma.halfGroup.create({
      data: h,
    })
    console.log(`Created halfGroup with id: ${halfGroup.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Semesters : `)
  for (const s of SemesterData) {
    const semester = await prisma.semester.create({
      data: s,
    })
    console.log(`Created semester with id: ${semester.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`classCompetencies : `)
  for (const cc of classCompetencyData) {
    const classCompetency = await prisma.classCompetency.create({
      data: cc,
    })
    console.log(`Created classCompetency with id: ${classCompetency.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`studentHalfGroups : `)
  for (const s of studentHalfGroupData) {
    const studentHalfGroup = await prisma.studentHalfGroup.create({
      data: s,
    })
    console.log(`Created studentHalfGroup with id: ${studentHalfGroup.id}`)
  }

  console.log(`-----------------------------------------------------`)

  console.log(`AverageMarks : `)
  for (const am of averageMarkData) {
    const averageMark = await prisma.averageMark.create({
      data: am,
    })
    console.log(`Created averageMark with id: ${averageMark.id}`)
  }

  console.log(`-----------------------------------------------------`)

  console.log(`AverageMarkTeachingUnits : `)
  for (const amtu of averageMarkTeachingUnitData) {
    const averageMarkTeachingUnit = await prisma.averageMarkTeachingUnit.create({
      data: amtu,
    })
    console.log(`Created averageMarkTeachingUnit with id: ${averageMarkTeachingUnit.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Absences : `)
  for (const a of absenceData) {
    const absence = await prisma.absence.create({
      data: a,
    })
    console.log(`Created absence with id: ${absence.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`TeacherClassModules : `)
  for (const tcm of teacherClassModuleData) {
    const teacherClassModule = await prisma.teacherClassModule.create({
      data: tcm,
    })
    console.log(`Created teacherClassModule with id: ${teacherClassModule.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Roles : `)
  for (const r of roleData) {
    const role = await prisma.role.create({
      data: r,
    })
    console.log(`Created role with id: ${role.id}`)
  }

  console.log(`-----------------------------------------------------`)
  
  console.log(`Permissions : `)
  for (const p of permissionData) {
    const permission = await prisma.permission.create({
      data: p,
    })
    console.log(`Created permission with id: ${permission.id}`)
  }

  // console.log(`-----------------------------------------------------`)
  
  // console.log(`RolePermissions : `)
  // for (const rp of rolePermissionData) {
  //   const rolePermission = await prisma.rolePermission.create({
  //     data: rp,
  //   })
  //   console.log(`Created rolePermission with id: ${rolePermission.id}`)
  // }

  // console.log(`-----------------------------------------------------`)
  
  // console.log(`UserRoles : `)
  // for (const ur of userRoleData) {
  //   const userRole = await prisma.userRole.create({
  //     data: ur,
  //   })
  //   console.log(`Created userRole with id: ${userRole.id}`)
  // }

  // console.log(`-----------------------------------------------------`)
  
  // console.log(`UserPermissions : `)
  // for (const up of userPermissionData) {
  //   const userPermission = await prisma.userPermission.create({
  //     data: up,
  //   })
  //   console.log(`Created userPermission with id: ${userPermission.id}`)
  // }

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