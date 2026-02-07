import { Routes } from '@angular/router';
import { StudentFilePage } from './features/student-file/student-file-page/student-file-page';
import { Dashboard } from './features/dashboard/dashboard';
import { StudentSurvey } from './features/student-survey/student-survey-page/student-survey-page';
import { StudentSurveyAnswer } from './features/student-survey/student-survey-answer-page/student-survey-answer-page';
import { StudentProfile } from './features/student-profile/student-profile/student-profile';
import { RespPedaSurvey } from './features/resp-peda-survey/resp-peda-survey-page/resp-peda-survey-page';
import { CreateSurvey } from './features/resp-peda-survey/create-survey/create-survey-page';

export const routes: Routes = [
    {
        path: 'dashboard',
        component: Dashboard,
        title: 'Tableau de Bord',
    },
    {
        path: 'student-file',
        component: StudentFilePage,
        title: 'Dossier Étudiant'
    },
    {
        path: 'student-survey',
        component: StudentSurvey,
        title: 'Enquêtes Étudiant'
    },
    {
        path: 'student-survey-answer/:id/:readonly',
        component: StudentSurveyAnswer,
        title: 'Enquêtes Étudiant'
    },
    {
        path: 'profile',
        component: StudentProfile,
        title: 'Profil – Étudiant'
    },
    {
        path: 'resp-peda-survey',
        component: RespPedaSurvey,
        title: 'Enquêtes Responsable Pédagogique'
    },
    {
        path: 'create-survey-page/:id',
        component: CreateSurvey,
        title: 'Création d\'enquête'
    },
];
