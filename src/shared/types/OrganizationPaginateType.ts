import { OrganizationType } from "./OrganizationType";

export interface OrganizationPaginateType{
	objects: OrganizationType[];
    current_page: number;
	has_next: boolean;
	has_prev: boolean;
	next_page: number;
	pages: number;
	per_page: number;
	prev_page: number;
	total: number;
}