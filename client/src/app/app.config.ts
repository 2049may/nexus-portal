import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { House, File, LucideAngularModule, LogOut, Menu, ChevronDown, ChevronRight, NotebookPen, Pencil, CircleAlert, Settings, Bell, Briefcase, ScrollText, TriangleAlert, Eye, Workflow, UserRoundX, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound  } from 'lucide-angular';
import { provideHttpClient } from '@angular/common/http';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(LucideAngularModule.pick({House, LogOut, Menu, File, ChevronDown, ChevronRight, NotebookPen, Pencil, CircleAlert, Settings, Bell, Briefcase, ScrollText, TriangleAlert, Eye, Workflow, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound}))
  ]
};
