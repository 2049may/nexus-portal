import { NextFunction, Request, Response, Router } from 'express';
import {
    getAllWorkExperiences,
    getWorkExperiencesByStudentId
} from './work-experience.service';

const router = Router();

/**
 * Get work experiences
 * @route {GET} /work-experiences
 * @returns workExperiences: list of work experiences
 */
router.get('/work-experiences', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await getAllWorkExperiences();
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.get('/students/:id/work-experiences', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = parseInt(req.params.id);
    const type = req.query.type as string | undefined;
    const result = await getWorkExperiencesByStudentId(studentId, type);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
