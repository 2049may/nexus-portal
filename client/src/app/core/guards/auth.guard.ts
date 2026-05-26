import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../auth-service';
import { UserType } from '@server/db/generated/enums';
import { map, take, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { getHomeRoute } from '../utils/home-route';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.getCurrentUser()) {
    return true;
  }

  if (authService.getToken()) {
    return authService.loadCurrentUser().pipe(
      map(() => true),
      catchError(() => {
        router.navigate(['/login']);
        return of(false);
      })
    );
  }

  router.navigate(['/login']);
  return false;
};

export const roleGuard = (allowedRoles: UserType[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.currentUser$.pipe(
      take(1),
      map(user => {
        if (!user) {
          router.navigate(['/login']);
          return false;
        }

        const userTypes = new Set<UserType>([
          user.type,
          ...( user.roles ?? []).map(r => r.name as UserType),
        ]);

        if (allowedRoles.some(role => userTypes.has(role))) {
          return true;
        }

        router.navigate([getHomeRoute(user.type)]);
        return false;
      })
    );
  };
};

export const homeRedirectGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.currentUser$.pipe(
    take(1),
    map(user => {
      router.navigate([getHomeRoute(user?.type)]);
      return false;
    })
  );
};
