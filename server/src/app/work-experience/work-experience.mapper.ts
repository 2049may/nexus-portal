import { WorkExperience } from "../../../db/generated/client";
import { companyMapper } from "../company/company.mapper";
import { studentMapper } from "../student/student.mapper";
import { teacherMapper } from "../teacher/teacher.mapper";

export const workExperienceMapper = (workExperience: WorkExperience & { company?: any; student?: any; academic_tutor?: any }) => ({
    id: workExperience.id,
    type: workExperience.type,
    contract: workExperience.contract,
    professional_tutor: workExperience.professional_tutor,
    position: workExperience.position,
    mission: workExperience.mission,
    start_date: workExperience.start_date,
    end_date: workExperience.end_date,
    created_at: workExperience.created_at,
    updated_at: workExperience.updated_at,
    company: workExperience.company ? companyMapper(workExperience.company) : undefined,
    company_id: workExperience.company_id,
    student: workExperience.student ? studentMapper(workExperience.student) : undefined,
    student_id: workExperience.student_id,
    academic_tutor: workExperience.academic_tutor ? teacherMapper(workExperience.academic_tutor) : undefined,
    teacher_id: workExperience.teacher_id,
});