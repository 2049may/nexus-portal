const surveyMapper = (survey: any, id?: number) => ({
  id: survey.id,
  name: survey.name,
  type: survey.type,
  limit_date: survey.limit_date,
  createdAt: survey.createdAt,
  updatedAt: survey.updatedAt,
  questions: survey.questions,
  student: survey.student,
});

export default surveyMapper