const userMapper = (user: any, id?: number) => ({
  id: user.id,
  first_name: user.first_name,
  last_name: user.last_name,
  personal_email: user.personal_email,
  school_email: user.school_email,
  password: user.password,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
  type: user.type,
});

export default userMapper