export interface WorkExperienceModel {
    company: string;
    position: string;
    contract: 'CDI' | 'CDD' | 'Intérim' | 'Alternance' | 'Stage' | 'Apprentissage' | 'Professionnalisation' | null;
    academicTutor: string | null;
    professionalTutor: string | null;
    startDate: string;
    endDate: string | null;
}
