import { NextFunction, Request, Response, Router } from 'express';
import {
    getAllStudents
} from './student.service';

const router = Router();

/**
 * Get students
 * @route {GET} /students
 * @returns students: list of students
 * @returns studentsCount: number of students
 */
router.get('/students', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await getAllStudents();
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;