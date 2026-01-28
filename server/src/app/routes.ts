import { Router } from 'express';
import userController from './user/user.controller';
import alertController from './alert/alert.controller';

const api = Router()
  .use(userController)
  .use(alertController);

export default Router().use('/api', api);