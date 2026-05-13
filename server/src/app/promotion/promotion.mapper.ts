const promotionMapper = (promotion: any, id?: number) => ({
  id: promotion.id,
  name: promotion.name,
  diploma: promotion.diploma,
  start_date: promotion.start_date,
  end_date: promotion.end_date,
  created_at: promotion.created_at,
  updated_at: promotion.updated_at,
});

export default promotionMapper