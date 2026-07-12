import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ConnectionAPI, { connectionAPIPost, MethodType } from "../functions/connection/connectionAPI";
import useAuthInterceptor from "./useAuthInterceptor";
import { URL_LOGIN } from "../constants/urls";
import { ERROR_AUTH } from "../constants/errosStatus";
import { useGlobalReducer } from "../../store/reducers/globalReducer/useGlobalReducer";
import { NotificationEnum } from "../types/NotificationType";
import { HomeRoutesEnum } from "../../modules/home/routes";


export const useRequests = () => {
    const [loading] = useState(false);
    const { setNotification } = useGlobalReducer();
    useAuthInterceptor();

    const request = async <T>(
        url: string, 
        method: MethodType, 
        saveGlobal?: (object: T) => void,
        body?: unknown,
    ):Promise<T | undefined> => {
        const response: T | undefined = await ConnectionAPI.connect<T>(url, method, body)
            .then((data) => {
                if(saveGlobal) saveGlobal(data);
                return data;
            }).catch((error: Error) => {
                if(error.message.includes('is not allowed to trigger')){
                    setNotification('Usuário não tem permissão!', NotificationEnum.ERROR);
                }
                else if(error.message.includes('not allowed')){
                    setNotification('Usuário não tem permissão!', NotificationEnum.ERROR);
                }
                else setNotification(error.message, NotificationEnum.ERROR);
                return undefined;
            });
        return response;
    }

    const authRequest = async (body: unknown, navigate: ReturnType<typeof useNavigate>): Promise<void>  => {
        await connectionAPIPost(URL_LOGIN, body)
        .then(() => {
            navigate(HomeRoutesEnum.HOME);
        })
        .catch((error: Error) => {
            console.log(error.message);
            setNotification(ERROR_AUTH, NotificationEnum.ERROR);
            return undefined;
        });
    }

    const authRequestLink = async (body: unknown): Promise<void>  => {
        await connectionAPIPost(`${URL_LOGIN}/link`, body)
        .catch((error: Error) => {
            console.log(error.message);
            setNotification(ERROR_AUTH, NotificationEnum.ERROR);
            return undefined;
        });
    }

    return {
        loading,
        request,
        authRequest,
        authRequestLink
    }
}