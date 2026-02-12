import prisma from "../../client";
import { annotationMapper } from "./annotation.mapper";

export const getAllAnnotations = async () => {
    const annotations = await prisma.annotation.findMany();
    return annotations.map(annotationMapper);
}

export const getAnnotationsByStudentCode = async (student_code: string) => {
    const annotations = await prisma.annotation.findMany({
        where: {
            recipient: {
                student_code: student_code
            }
        }
    });
    return annotations.map(annotationMapper);
}

export const getAnnotationsByRecipientId = async (id: number) => {
    const annotations = await prisma.annotation.findMany({
        where: {
            recipient_id: id
        }
    });
    return annotations.map(annotationMapper);
}

export const getAnnotationCountByRecipientId = async (id: number) => {
    const count = await prisma.annotation.count({
        where: {
            recipient_id: id
        }
    });
    return count;
}