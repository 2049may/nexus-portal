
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
  student?: Student | null;
}

enum UserType {
  Student,
  Teacher
}

export interface Student {
  id: number;
  high_school?: string;
  diploma?: string;
  is_representative: boolean;
  user: User;
  studentCode?: string; 
  responses?: Response[]
}