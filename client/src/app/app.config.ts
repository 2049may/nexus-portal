import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { House, File, LucideAngularModule, LogOut, Menu, ChevronDown, ChevronRight, NotebookPen, Pencil, CircleAlert, Settings, Bell, Briefcase, ScrollText, TriangleAlert, Eye, Workflow, UserRoundX, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound, GraduationCap  } from 'lucide-angular';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    importProvidersFrom(LucideAngularModule.pick({House, LogOut, Menu, File, ChevronDown, ChevronRight, NotebookPen, Pencil, CircleAlert, Settings, Bell, Briefcase, ScrollText, TriangleAlert, Eye, Workflow, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound, GraduationCap }))
  ]
};
