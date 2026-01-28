import { NextFunction, Request, Response, Router } from 'express';
import {
  getAllSurveys,
  deleteSurvey,
  getSurveysByStudentId,
  getQuestionsBySurveyId,
} from './survey.service';

const router = Router();

/**
 * Get surveys
 * @route {GET} /surveys
 * @returns list of surveys
 */
router.get('/surveys', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await getAllSurveys();
    res.json(result);
  } catch (error) {
    next(error);
  }
});



/**
 * Get surveys by student id
 * @route {GET} /survey/:id
 * @param id id of the student
 * @returns list of surveys
 */
router.get(
  '/surveys/student/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getSurveysByStudentId(+req.params.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },
);

/**
 * Get questions by survey id
 * @route {GET} /survey/questions/:id
 * @param id id of the survey
 * @returns list of questions
 */
router.get(
  '/surveys/questions/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getQuestionsBySurveyId(+req.params.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },
);


/**
 * Create survey
 * @route {POST} /surveys
 * @returns survey :  created survey
 */
// router.post('/surveys', async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const survey = await createSurvey(req.body.survey);
//     res.status(201).json({ survey });
//   } catch (error) {
//     next(error);
//   }
// });

/**
 * Update survey
 * @route {PUT} /survey/:id
 * @param id id of the survey
 * @bodyparam first_name new first_name
 * @bodyparam last_name new last_name
 * @bodyparam personal_email new personal_email
 * @bodyparam school_email new school_email
 * @bodyparam password new password
 * @bodyparam personal_email new personal_email
 * @bodyparam type new type
 * @returns survey updated survey
 */
// router.put('/survey/:id', async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const survey = await updateSurvey(req.body.survey, +req.params.id);
//       res.json({ survey });
//     } catch (error) {
//       next(error);
//     }
//   },
// );

/**
 * Delete survey
 * @route {DELETE} /survey/:id
 * @param id id of the survey
 */
router.delete(
  '/survey/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteSurvey(+req.params.id);
      res.sendStatus(204);
    } catch (error) {
      next(error);
    }
  },
);

export default router;