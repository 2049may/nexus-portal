import { Survey } from "../survey/survey.model";

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  personal_email: string;
  school_email: string;
  password: string;
  created_at: Date;
  updated_at: Date;
  type?: UserType;
}

enum UserType {
  Student,
  Teacher
}

export interface Student {
  id: number;
  high_school?: String;
  diploma?: String;
  is_representative: Boolean;
  user: User;
  surveys?: Survey[]
  responses?: Response[]
}