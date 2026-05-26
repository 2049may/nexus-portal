import { PermissionModel } from "./permission-model";

export interface UserRoleModel {
    id: number;
    name: string;
    created_at: Date;
    updated_at: Date;
    permissions: PermissionModel[];
}
