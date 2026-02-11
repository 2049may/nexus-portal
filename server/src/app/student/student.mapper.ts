const studentMapper = (student: any, id?: number) => ({
  id: student.id,
  high_school: student.high_school,
  diploma: student.diploma,
  is_representative: student.is_representative,
  user_id: student.user_id,
  studentCode: student.studentCode,
});

export default studentMapper