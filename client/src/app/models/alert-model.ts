export interface AlertModel {
    id: number;
    message: string;
    type: string;
    date: Date;
    redirectUrl?: string;
}