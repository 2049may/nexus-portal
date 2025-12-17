import { Routes } from '@angular/router';
import { StudentFilePage } from './features/student-file/student-file-page/student-file-page';

export const routes: Routes = [
    {
        path: 'student-file',
        component: StudentFilePage,
        title: 'Dossier Étudiant'
    }
];
