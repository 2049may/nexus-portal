import { UserType } from "@server/db/generated/enums";

export interface UserModel {
    id: number;
    first_name: string;
    last_name: string;
    username: string;
    gitlab_id?: number;
    personal_email?: string;
    school_email: string;
    avatar_url?: string;
    created_at: Date;
    updated_at: Date;
    type: UserType;
    student?: {
        student_code: string;
    };
}