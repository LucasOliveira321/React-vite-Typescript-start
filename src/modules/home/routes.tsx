import { lazy } from "react";
import { RouteObject } from "react-router-dom";

import SuspenseReact from "../../shared/components/Suspense/SuspenseReact";

const Home = lazy(() => import("./screens/Home"));

export enum HomeRoutesEnum{
    HOME = '/home'
}

export const homeRoutes: RouteObject[] = [
    {
        path: HomeRoutesEnum.HOME,
        element: (
            <SuspenseReact>
                <Home />
            </SuspenseReact>
        )
    }
]