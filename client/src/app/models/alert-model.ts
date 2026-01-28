export interface AlertModel {
    id: number;
    message: string;
    url?: string;
    type: 'Info' | 'Warning' | 'Critical';
    created_at: Date;
    updated_at: Date;
    student_id?: number;
}