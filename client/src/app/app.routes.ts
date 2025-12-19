import { Routes } from '@angular/router';
import { StudentFilePage } from './features/student-file/student-file-page/student-file-page';
import { Dashboard } from './features/dashboard/dashboard';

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
    }
];
