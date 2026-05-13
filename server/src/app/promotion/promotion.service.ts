import prisma from '../../client';
import promotionMapper from './promotion.mapper';
import { Promotion } from '../../../db/generated/client';

export const getAllPromotions = async () => {
    console.log("recherche des promotions");
    const promotions = await prisma.promotion.findMany({
        orderBy: [
            {end_date: 'desc'},
            {name: 'asc'},
        ],
    });
    console.log(promotions)
    return promotions.map((promotion: Promotion) => promotionMapper(promotion));
};