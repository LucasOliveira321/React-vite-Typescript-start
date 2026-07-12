export interface UserPermissionsType {
    user_id: string;
    roles: string[];
    first_name: string;
    last_name: string;
    company_id: number;
    company_type: string;
    buyer_type: string;
    operating_region: string;
    uf: string;
    company_business_name: string;
    permissions: {
        delete: boolean,
        get: boolean,
        path: string,
        post: boolean,
        put: boolean
      }[];
};