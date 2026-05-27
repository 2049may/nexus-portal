import { Router } from "express";
import userController from "./user/user.controller";
import surveyController from "./survey/survey.controller";
import alertController from "./alert/alert.controller";
import questionController from "./question/question.controller";
import optionController from "./option/option.controller";
import responseController from "./response/response.controller";
import annotationController from "./annotation/annotation.controller";
import competencyController from "./competency/competency.controller";
import studentController from "./student/student.controller";
import authController from "./auth/auth.controller";
import teacherController from "./teacher/teacher.controller";
import classController from "./class/class.controller";
import workExperienceController from "./work-experience/work-experience.controller";
import mailController from "./mail/mail.controller";
import promotionController from "./promotion/promotion.controller";
import semesterController from "./semester/semester.controller";
import gradeController from "./grade/grade.controller";

const api = Router()
    .use(userController)
    .use(alertController)
    .use(surveyController)
    .use(questionController)
    .use(optionController)
    .use(responseController)
    .use(competencyController)
    .use(annotationController)
    .use(studentController)
    .use(teacherController)
    .use(classController)
    .use(authController)
    .use(workExperienceController)
    .use(mailController)
    .use(promotionController)
    .use(semesterController)
    .use(gradeController);

export default Router().use("/api", api);
