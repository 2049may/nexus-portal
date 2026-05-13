const semesterMapper = (semester: any, id?: number) => ({
  id: semester.id,
  name: semester.name,
  hourly_amount: semester.hourly_amount,
  created_at: semester.created_at,
  updated_at: semester.updated_at,
});

export default semesterMapper