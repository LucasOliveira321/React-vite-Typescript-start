import { useEffect, useState } from 'react';

import { useRequests } from './useRequests';
import { URL_LOGIN_ME, URL_LOGIN_REFRESH } from '../constants/urls';
import { MethodsEnum } from '../enums/methods.enum';
import { UserPermissionsType } from '../types/UserPermissionsType';


export const useUserPermissions = () => {
  const { request } = useRequests();
  const [ permissions, setPermissions ] = useState<UserPermissionsType | null>(null);

  const refreshUserToken = () => request(URL_LOGIN_REFRESH, MethodsEnum.POST, setPermissions);

  useEffect(() => {
    request(URL_LOGIN_ME, MethodsEnum.GET)
      .then((response:any) => {
        setPermissions({
          user_id: response.user_id,
          roles: response.roles,
          first_name: response.first_name,
          last_name: response.last_name,
          company_id: response.company_id,
          company_type: response.company_type,
          buyer_type: response.buyer_type,
          operating_region: response.operating_region,
          uf: response.uf,
          company_business_name: response.company_business_name,
          permissions: response.permissions
        });
      });
  }, []);

  return {
    permissions,
    refreshUserToken
  }
};
