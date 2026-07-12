import { PathType } from "./PathType";

export interface AuthorityType {
    id: number;
    path_id: string;
    path: PathType,
    get: boolean;
    put: boolean;
    delete: boolean;
    post: boolean;
    created_on: string;
    updated_on: string;
}