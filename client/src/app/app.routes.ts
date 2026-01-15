import { Routes } from '@angular/router';
import { StudentFilePage } from './features/student-file/student-file-page/student-file-page';
import { Dashboard } from './features/dashboard/dashboard';
import { StudentSurvey } from './features/student-survey/student-survey';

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
    }
];
