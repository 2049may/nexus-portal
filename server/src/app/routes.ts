import { Router } from 'express';
import userController from './user/user.controller';
import surveyController from './survey/survey.controller';
import alertController from './alert/alert.controller';
import questionController from './question/question.controller';
import optionController from './option/option.controller';
import responseController from './response/response.controller';

const api = Router()
  .use(userController)
  .use(alertController)
  .use(surveyController)
  .use(questionController)
  .use(optionController)
  .use(responseController);

export default Router().use('/api', api);