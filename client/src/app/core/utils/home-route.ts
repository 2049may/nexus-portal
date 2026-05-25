import { UserType } from '@server/db/generated/enums';

export function getHomeRoute(type: UserType | undefined): string {
    switch (type) {
        case UserType.Student:     return '/dashboard';
        case UserType.Teacher:     return '/cohort-overview';
        case UserType.RespPeda:    return '/cohort-overview';
        case UserType.Secretariat: return '/import-export';
        case UserType.Admin:       return '/cohort-overview';
        case UserType.Direction:   return '/cohort-overview';
        default:                   return '/login';
    }
}
