import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import SuspenseReact from "../../shared/components/Suspense/SuspenseReact";

const LoginScreen = lazy(() => import("./screens/LoginScreen"));
const RecoverPassword = lazy(() => import("./screens/RecoverPassword"));
const RedefinePassword = lazy(() => import("./screens/RedefinePassword"));
const ConfirmRegistration = lazy(() => import("./screens/ConfirmRegistration"));

export enum LoginRoutesEnum{
  LOGIN = '/login',
  RECOVER_PASSWORD = '/recuperar-senha',
  REDEFINE_PASSWORD = '/redefinir-senha',
  CONFIRM_REGISTER = '/confirmar-cadastro'
}

export const loginRoutes: RouteObject[] = [
    {
      path: LoginRoutesEnum.LOGIN,
      element: (
        <SuspenseReact>
          <LoginScreen/>
        </SuspenseReact>
      ),
    },
    {
      path: LoginRoutesEnum.RECOVER_PASSWORD,
      element: (
        <SuspenseReact>
          <RecoverPassword/>
        </SuspenseReact>
      ),
    },
    {
      path: LoginRoutesEnum.REDEFINE_PASSWORD,
      element: (
        <SuspenseReact>
          <RedefinePassword/>
        </SuspenseReact>
      ),
    },
    {
      path: LoginRoutesEnum.CONFIRM_REGISTER,
      element: (
        <SuspenseReact>
          <ConfirmRegistration/>
        </SuspenseReact>
      ),
    }
];