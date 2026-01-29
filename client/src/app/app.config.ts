import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { House, File, LucideAngularModule, LogOut, Menu, ChevronDown, ChevronRight, NotebookPen, Briefcase, ScrollText, Workflow, UserRoundX, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound } from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    importProvidersFrom(LucideAngularModule.pick({House, LogOut, Menu, File, ChevronDown, ChevronRight, NotebookPen, Briefcase, ScrollText, Workflow, Cog, AlarmClockOff, ExternalLink, Gitlab, BriefcaseBusiness, UserRound}))
  ]
};
