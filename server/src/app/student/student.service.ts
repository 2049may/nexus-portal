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
            user: true
        }
    });

    if (!student) {
        throw new HttpException(404, { errors: { student: ["not found"] } });
    }

    // Récupérer toutes les notes de l'étudiant avec leurs relations
    const averageMarks = await prisma.averageMark.findMany({
        where: {
            student_id: id
        },
        include: {
            module: true
        }
    });
};