import { UserType } from "@server/db/generated/enums";

export const USER_TYPE_MAP: Record<UserType, string> = {
    [UserType.Student]: 'Étudiant',
    [UserType.Teacher]: 'Enseignant',
    [UserType.RespPeda]: 'Responsable Pédagogique',
    [UserType.Secretariat]: 'Secrétariat Pédagogique',
    [UserType.Admin]: 'Administrateur',
    [UserType.Direction]: 'Direction',
}