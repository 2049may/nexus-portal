import prisma from '../../client';
import studentMapper from './student.mapper';
import HttpException from '../http_exception/http-exception.model';
import { Student } from '../../../db/generated/client';

export const getAllStudents = async () => {
    console.log("recherche des étudiants");
    const students = await prisma.student.findMany();
    console.log(students)
    return students.map((student: Student) => studentMapper(student));
};

export const getEvaluationPeriodResultsById = async (id: number) => {
    console.log(`Recherche des résultats par période d'évaluation pour l'étudiant ${id}`);

    // Vérifier que l'étudiant existe
    const student = await prisma.student.findUnique({
        where: { id: id },
        include: {
            user: true,
            studentHalfGroups: {
                include: {
                    semester: {
                        include: {
                            promotion: true,
                            classCompetencies: {
                                include: {
                                    competency: {
                                        include: {
                                            teachingUnit: true
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    });

    if (!student) {
        throw new HttpException(404, { errors: { student: ["not found"] } });
    }

    // Récupérer toutes les notes de l'étudiant avec leurs relations complètes
    const averageMarks = await prisma.averageMark.findMany({
        where: {
            student_id: id
        },
        include: {
            module: true,
            averageMarkTeachingUnits: {
                include: {
                    teachingUnit: true
                }
            }
        }
    });

    // Grouper par semester et construire la structure EvaluationPeriodDetailsModel
    const semesterMap = new Map();

    for (const shg of student.studentHalfGroups) {
        const semester = shg.semester;
        
        if (!semester || semesterMap.has(semester.id)) continue;

        // Récupérer le year et order du semester à partir de la promotion
        const promotion = semester.promotion;
        const semesterNumber = parseInt(semester.name.match(/(\d+)(?!.*\d)/)?.[0] || '1');
        const year = Math.ceil(semesterNumber / 2);
        const order = semesterNumber;

        // Récupérer les unités d'enseignement pour ce semester
        // Les teachingUnits sont filtrées selon leur code qui commence par le numéro du semestre
        const teachingUnitsSet = new Map();
        const semesterPrefix = `UE${semesterNumber}`;
        
        // D'abord, chercher dans les classCompetencies du semester
        for (const cc of semester.classCompetencies) {
            if (cc.competency?.teachingUnit) {
                for (const tu of cc.competency.teachingUnit) {
                    if (tu.code.startsWith(semesterPrefix)) {
                        if (!teachingUnitsSet.has(tu.id)) {
                            teachingUnitsSet.set(tu.id, {
                                id: tu.id,
                                label: tu.code,
                                order: parseInt(tu.code.substring(4)) || tu.id
                            });
                        }
                    }
                }
            }
        }
        
        // Ensuite, compléter avec les teachingUnits présentes dans les averageMarks si nécessaire
        for (const am of averageMarks) {
            for (const amtu of am.averageMarkTeachingUnits) {
                if (amtu.teachingUnit && amtu.teachingUnit.code.startsWith(semesterPrefix)) {
                    if (!teachingUnitsSet.has(amtu.teachingUnit.id)) {
                        teachingUnitsSet.set(amtu.teachingUnit.id, {
                            id: amtu.teachingUnit.id,
                            label: amtu.teachingUnit.code,
                            order: parseInt(amtu.teachingUnit.code.substring(4)) || amtu.teachingUnit.id
                        });
                    }
                }
            }
        }
        
        const teachingUnits = Array.from(teachingUnitsSet.values())
            .sort((a, b) => a.order - b.order);

        // Construire les rows avec les modules et leurs coefficients
        const rows: any[] = [];
        const moduleMap = new Map();

        for (const am of averageMarks) {
            if (!am.module) continue;

            // Vérifier que le module appartient à ce semestre
            // Le numéro du semestre est le chiffre après la première lettre du code
            const moduleCode = am.module.code;
            const moduleSemesterNumber = parseInt(moduleCode.substring(1, 2));
            
            if (moduleSemesterNumber !== semesterNumber) continue;

            const moduleKey = am.module.id;

            // Récupérer les coefficients pour ce module
            const coefficients = am.averageMarkTeachingUnits
                .filter(amtu => amtu.teachingUnit)
                .map(amtu => ({
                    teachingUnitId: amtu.teachingUnit!.id,
                    value: amtu.coefficient
                }));

            // Si des coefficients existent et sont pertinents pour ce semester, ajouter le module
            if (coefficients.length > 0) {
                if (!moduleMap.has(moduleKey)) {
                    moduleMap.set(moduleKey, {
                        id: am.module.id,
                        label: `${am.module.code} ${am.module.name}`,
                        order: am.module.id,
                        value: am.value,
                        coefficients: coefficients
                    });
                } else {
                    // Fusionner les coefficients s'il y a plusieurs entrées
                    moduleMap.get(moduleKey).coefficients.push(...coefficients);
                }
            }
        }

        // Convertir la map en array trié
        const sortedRows = Array.from(moduleMap.values())
            .sort((a, b) => a.order - b.order);

        semesterMap.set(semester.id, {
            name: semester.name,
            year: year,
            order: order,
            teachingUnits: teachingUnits,
            rows: sortedRows
        });
    }

    // Convertir le map en array trié par order
    const evaluationPeriods = Array.from(semesterMap.values())
        .sort((a, b) => a.order - b.order);

    console.log(evaluationPeriods)
    return evaluationPeriods;
};