import { NextFunction, Request, Response, Router } from 'express';
import {
    // createSurvey,
  getAllSurveys,
  getSurveyById,
  // updateSurvey,
  deleteSurvey,
} from './survey.service';

const router = Router();

/**
 * Get surveys
 * @route {GET} /surveys
 * @returns surveys: list of surveys
 * @returns surveyCount: number of surveys
 */
router.get('/surveys', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await getAllSurveys();
    res.json(result);
  } catch (error) {
    next(error);
  }
});


// Y'A QUE LE GET ALL QUI MARCHE

/**
 * Get survey
 * @route {GET} /survey/:id
 * @param id id of the survey
 */
router.get(
  '/survey/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await getSurveyById(+req.params.id);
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