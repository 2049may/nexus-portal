import { UserType } from "@server/db/generated/enums";
import { AnnotationModel } from "./annotation-model";
import { StudentModel } from "./student-model";
import { TeacherModel } from "./teacher-model";
import { UserRoleModel } from "./user-role-model";
import { UserPermissionModel } from "./user-permission-model";

export interface UserModel {
    id: number;
    first_name: String;
    last_name :String;
    personal_email: String;
    school_email: String;
    password: String;
    created_at: Date;
    updated_at: Date;
    annotations: AnnotationModel[];
    written_annotations: AnnotationModel[];
    type: UserType;
    student?: StudentModel;
    teacher?: TeacherModel;
    userRole: UserRoleModel[];
    userPermission: UserPermissionModel[]
}
