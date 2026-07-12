import { RoleType } from "./RoleType";

export interface UserType {
    id: number;
    first_name: string;
    last_name: string;
    uf: string;
    email: string;
    email_confirmation_token: string;
    email_confirmed_at: string;
    forgotten_password_token: string;
    company_id: number;
    roles: RoleType[];
    terms_and_conditions: boolean;
    active: boolean;
    created_on: string;
    updated_on: string;
}