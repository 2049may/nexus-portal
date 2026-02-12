export interface StudentModel {
  id: number,
  high_school: string,
  diploma: string,
  is_representative: boolean
  user_id: number
  studentCode: string
  user: {
    id: number;
    first_name: string;
    last_name: string;
    personal_email?: string;
    school_email: string;
  }
}
