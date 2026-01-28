import { NextFunction, Router, Request, Response } from "express";
import { getAlertsByUserId, getAllAlerts } from "./alert.service";

const router = Router();

/**
 * Get all alerts
 * @route {GET} /alerts
 * @returns alerts: list of alerts
 */
router.get('/alerts', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await getAllAlerts();
        res.json(result);
    } catch (error) {
        next(error);
    }
});

/**
 * Get alerts by user ID
 * @route {GET} /alerts/user/:userId
 * @param userId - ID of the user
 * @returns list of alerts for the specified user
 */
router.get('/alerts/user/:userId', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = parseInt(req.params.userId, 10);
        const alerts = await getAlertsByUserId(userId);
        res.json({ alerts });
    } catch (error) {
        next(error);
    }
});

export default router;