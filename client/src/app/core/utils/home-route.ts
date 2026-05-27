import { UserType } from '@server/db/generated/enums';

export function getHomeRoute(type: UserType | undefined): string {
    switch (type) {
        case UserType.Student:     return '/student-dashboard';
        case UserType.Teacher:     return '/cohort-overview';
        case UserType.RespPeda:    return '/cohort-overview';
        case UserType.Secretariat: return '/imports';
        case UserType.Admin:       return '/admin-dashboard';
        case UserType.Direction:   return '/cohort-overview';
        default:                   return '/login';
    }
}
