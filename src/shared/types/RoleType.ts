import { AuthorityType } from "./AuthorityType";

export interface RoleType {
    id: number;
    name: string;
    authorities: AuthorityType[];
    created_on: string;
    updated_on: string;
}