import { Routes } from '@angular/router';
import { StudentFilePage } from './features/student-file/student-file-page/student-file-page';
import { StudentDashboard } from './features/dashboards/student-dashboard/student-dashboard';
import { StudentSurvey } from './features/student-survey/student-survey-page/student-survey-page';
import { StudentSurveyAnswer } from './features/student-survey/student-survey-answer-page/student-survey-answer-page';
import { LoginComponent } from './features/auth/login.component';
import { Layout } from './shared/components/layout/layout/layout';
import { authGuard, roleGuard } from './core/guards/auth.guard';
import { UserType } from '@server/db/generated/enums';
import { StudentProfile } from './features/student-profile/student-profile/student-profile';
import { RespPedaSurvey } from './features/resp-peda-survey/resp-peda-survey-page/resp-peda-survey-page';
import { CreateSurvey } from './features/resp-peda-survey/create-survey/create-survey-page';
import { TeacherMyStudentsPage } from './features/teacher-my-students/teacher-my-students-page/teacher-my-students-page';
import { LoginPage } from './features/auth/components/login-page/login-page';
import { PageNotFound } from './shared/components/page-not-found/page-not-found';
import { CohortOverviewPage } from './features/cohort-overview/cohort-overview-page';
import { StatisticsPage } from './features/statistics/statistics-page';
import { ImportExportPage } from './features/import-export/import-export-page';
import { AdminUsersPage } from './features/admin-users/admin-users-page';
import { homeRedirectGuard } from './core/guards/auth.guard';
import { ChangePasswordPage } from './features/auth/components/change-password-page/change-password-page';
import { ChangeAvatarPage } from './features/auth/components/change-avatar-page/change-avatar-page';
import { AdminDashboard } from './features/dashboards/admin-dashboard/admin-dashboard';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent,
        title: 'Connexion'
    },
    {
        path: 'login-page',
        component: LoginPage,
        title: 'Connexion'
    },
    {
        path: 'auth/callback',
        loadComponent: () => import('./features/auth/auth-callback.component').then(m => m.AuthCallbackComponent),
    },
    {
        path: 'page-not-found',
        component: PageNotFound,
        title: 'Page non trouvée'
    },
    {
        path: '',
        component: Layout,
        canActivate: [authGuard],
        children: [
            {
                path: 'dashboard',
                component: StudentDashboard,
                title: 'Tableau de Bord',
                canActivate: [roleGuard([UserType.Student])]
            },
            {
                path: 'admin-dashboard',
                component: AdminDashboard,
                title: 'Tableau de Bord',
                canActivate: [roleGuard([UserType.Admin])]
            },
            {
                path: 'profile/:id',
                component: StudentProfile,
                title: 'Profil Étudiant',
                canActivate: [roleGuard([UserType.Student, UserType.Teacher, UserType.RespPeda, UserType.Secretariat, UserType.Admin])]
            },
            {
                path: 'student-file',
                component: StudentFilePage,
                title: 'Dossier étudiant',
                canActivate: [roleGuard([UserType.Student])]
            },
            {
                path: 'student-survey',
                component: StudentSurvey,
                title: 'Enquêtes',
                canActivate: [roleGuard([UserType.Student])]
            },
            {
                path: 'student-survey-answer/:id',
                component: StudentSurveyAnswer,
                title: 'Enquêtes',
                canActivate: [roleGuard([UserType.Student])]
            },
            {
                path: 'resp-peda-survey',
                component: RespPedaSurvey,
                title: 'Enquêtes',
                canActivate: [roleGuard([UserType.Teacher])]
            },
            {
                path: 'create-survey-page/:id',
                component: CreateSurvey,
                title: 'Création d\'enquête',
                canActivate: [roleGuard([UserType.Teacher])]
            },
            {
                path: 'teacher-my-students',
                component: TeacherMyStudentsPage,
                title: 'Mes étudiants',
                canActivate: [roleGuard([UserType.Teacher])]
            },
            {
                path: 'resp-peda-survey',
                component: RespPedaSurvey,
                title: 'Enquêtes',
                canActivate: [roleGuard([UserType.RespPeda])]
            },
            {
                path: 'create-survey-page/:id',
                component: CreateSurvey,
                title: "Création d'enquête",
                canActivate: [roleGuard([UserType.Teacher, UserType.RespPeda])]
            },
            {
                path: 'cohort-overview',
                component: CohortOverviewPage,
                title: 'Vue d\'ensemble des cohortes',
                canActivate: [roleGuard([UserType.RespPeda, UserType.Secretariat, UserType.Admin, UserType.Direction])]
            },

            {
                path: 'statistics',
                component: StatisticsPage,
                title: 'Statistiques',
                canActivate: [roleGuard([UserType.Direction, UserType.Admin])]
            },
            {
                path: 'import-export',
                component: ImportExportPage,
                title: 'Import / Export',
                canActivate: [roleGuard([UserType.Secretariat, UserType.Admin])]
            },

            {
                path: 'admin-users',
                component: AdminUsersPage,
                title: 'Gestion des utilisateurs',
                canActivate: [roleGuard([UserType.Admin])]
            },
            {
                path: 'change-password',
                component: ChangePasswordPage,
                title: 'Changer de mot de passe',
            },
            {
                path: 'change-avatar',
                component: ChangeAvatarPage,
                title: 'Changer la photo de profil',
            },
            {
                path: '**',
                canActivate: [homeRedirectGuard],
                component: Layout
            }
        ]
    },
    {
        path: '**',
        component: PageNotFound,
        title: 'Page non trouvée'
    }
];