import { Router } from 'express';
import userController from './user/user.controller';
import surveyController from './survey/survey.controller';

const api = Router()
  .use(userController)
  .use(surveyController);

export default Router().use('/api', api);