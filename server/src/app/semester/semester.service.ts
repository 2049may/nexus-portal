import prisma from '../../client';
import semesterMapper from './semester.mapper';
import { Semester } from '../../../db/generated/client';
import HttpException from '../http_exception/http-exception.model';

export const getAllSemesters = async () => {
    console.log("recherche des semestres");
    const semesters = await prisma.semester.findMany({
        orderBy: {
            name: 'asc',
        },
    });
    console.log(semesters)
    return semesters.map((semester: Semester) => semesterMapper(semester));
};

export const getSemestersByPromotionId = async (promotionId: number) => {
    const promotion = await prisma.promotion.findUnique({
        where: { id: promotionId }
    });

    if (!promotion) {
        throw new HttpException(404, { errors: { promotion: ["not found"] } });
    }
    const semesters = await prisma.semester.findMany({
        where: {
            promotion_id: promotionId
        },
        distinct: ['id'],
        orderBy: {
            name: 'asc',
        },
        include: {
            studentHalfGroups: true,
            classCompetencies: true,
            absences: true,
        }
    });

    return {
        semesters: semesters.map((semester: Semester) => semesterMapper(semester)),
        semestersCount: semesters.length,
    };
};