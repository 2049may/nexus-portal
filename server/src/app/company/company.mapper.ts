import { Company } from "../../../db/generated/client";

export const companyMapper = (company: Company) => ({
    id: company.id,
    namme: company.name,
    siret: company.siret,
    business_sector: company.business_sector,
    email: company.email,
    phone: company.phone,
    address: company.address,
    created_at: company.created_at,
    updated_at: company.updated_at,
});