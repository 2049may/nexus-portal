import { NextFunction, Request, Response, Router } from 'express';
import {
    getAllSemesters,
    getSemestersByPromotionId,
} from './semester.service';

const router = Router();

/**
 * Get semesters
 * @route {GET} /semesters
 * @returns semesters: list of semesters
 * @returns semestersCount: number of semesters
 */
router.get('/semesters', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await getAllSemesters();
        res.json(result);
    } catch (error) {
        next(error);
    }
});

/**
 * Get semesters by promotion id
 * @route {GET} /semesters/promotion/:promotionId
 * @param promotionId id of the promotion
 * @returns semesters: list of semesters
 * @returns semestersCount: number of semesters
 */
router.get('/semesters/promotion/:promotionId', async (req, res, next) => {
    try {
        const promotionId = parseInt(req.params.promotionId);
        const result = await getSemestersByPromotionId(promotionId);
        res.json(result);
    } catch (error) {
        next(error);
    }
});

export default router;