import { NextFunction, Request, Response, Router } from 'express';
import {
  getAllPromotions,
} from './promotion.service';

const router = Router();

/**
 * Get promotions
 * @route {GET} /promotions
 * @returns promotions: list of promotions
 * @returns promotionsCount: number of promotions
 */
router.get('/promotions', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await getAllPromotions();
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;