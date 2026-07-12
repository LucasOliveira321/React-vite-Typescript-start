import { RouteObject, RouterProvider, createBrowserRouter } from "react-router-dom";
import type { Router as RemixRouter} from "@remix-run/router";

import './main.css';
import SuspenseReact from "./shared/components/Suspense/SuspenseReact";
import { loginRoutes } from './modules/login/routes';
import { firstScreenRoutes } from "./modules/firstScreen/routes";
import { useNotification } from "./shared/hooks/useNotification";
import { homeRoutes } from "./modules/home/routes";

const routes: RouteObject[] = [...loginRoutes];
const routesLoggedIn: RouteObject[] = [
  ...homeRoutes,
  ...firstScreenRoutes
]

const router: RemixRouter = createBrowserRouter([...routes, ...routesLoggedIn]);

function App() {
  const { contextHolder } = useNotification();

  return(
    <>
      {contextHolder}
      <SuspenseReact>
        <RouterProvider router={router} />
      </SuspenseReact>
    </>
  );
}
export default App