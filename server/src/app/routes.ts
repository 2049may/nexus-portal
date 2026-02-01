import { Router } from 'express';
import userController from './user/user.controller';
import surveyController from './survey/survey.controller';
import alertController from './alert/alert.controller';

const api = Router()
  .use(userController)
  .use(alertController)
  .use(surveyController);

export default Router().use('/api', api);