import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginRoutesEnum } from '../../modules/login/routes';
import { URL_LOGIN_REFRESH } from '../constants/urls';

const useAuthInterceptor = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;
                    try {
                        const refreshResponse = await axios.post(
                            URL_LOGIN_REFRESH,
                            {},
                            { withCredentials: true }
                        );
                        if (refreshResponse.status === 200) {
                            return axios(originalRequest);
                        }
                    } catch (refreshError: any) {
                        if (
                            refreshError.response?.data?.msg?.includes('Refresh failed') ||
                            refreshError.response?.data?.msg?.includes('Missing cookie "access_token_cookie"')
                        ) {
                            navigate(LoginRoutesEnum.LOGIN);
                        }
                    }
                }

                return Promise.reject(error);
            }
        );

        return () => axios.interceptors.response.eject(interceptor);
    }, [navigate]);
};

export default useAuthInterceptor;
