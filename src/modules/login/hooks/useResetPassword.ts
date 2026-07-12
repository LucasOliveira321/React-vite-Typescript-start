import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useGlobalReducer } from "../../../store/reducers/globalReducer/useGlobalReducer";
import { validateResetPassword } from "../../../shared/functions/formValidation/formValidation";
import { NotificationEnum } from "../../../shared/types/NotificationType";
import { connectionAPIPost } from "../../../shared/functions/connection/connectionAPI";
import { URL_USER } from "../../../shared/constants/urls";
import { ResetPassword } from "../../../shared/dto/ResetPassword.dto";
import { LoginRoutesEnum } from "../routes";

export const useResetPassword = () => {
    const { setNotification } = useGlobalReducer();
    const navigate = useNavigate();
    const [errors, setErrors] = useState<Partial<ResetPassword>>({});
    const [resetPassword, setRecoverPassword] = useState<ResetPassword>({
        password: '',
        password_confirmation: '',
        forgotten_password_token: '',
        email: ''
    });

    const handleInsert = async (e: React.FormEvent, setLoading: any) => {
        e.preventDefault();
        const validationForm = validateResetPassword(resetPassword);
        if(Object.keys(validationForm).length > 0){
            setErrors(validationForm);
            return;
        }
        setErrors({});
        setLoading(true);
        connectionAPIPost(`${URL_USER}/new-password`, resetPassword)
        .then(() => {
            setNotification('Senha modificada com sucesso!', NotificationEnum.SUCCESS);
            navigate(LoginRoutesEnum.LOGIN);
        })
        .catch((error: Error) => {
            if(error.message.includes('Token type could not be determined')){
                setNotification('Token invalido, entre em contato com o suporte!', NotificationEnum.ERROR);
            }else if(error.message.includes('User not found or token expired.')){
                setNotification('Usuário não encontrado ou Token invalido, entre em contato com o suporte!', NotificationEnum.ERROR);
            }else if(error.message.includes('Invalid password')){
                setNotification('Senha inválida!', NotificationEnum.ERROR);
            }else if(error.message.includes('Passwords do not match')){
                setNotification('As senhas estão diferentes!', NotificationEnum.ERROR);
            }else{
                setNotification(error.message, NotificationEnum.ERROR);
            }
        })
        .finally(() => setLoading(false));
    }

    // INPUT EVENT
    const onChange = (event: React.ChangeEvent<HTMLInputElement>, nameObject: string) => {
        setRecoverPassword({
            ...resetPassword,
            [nameObject]: event.target.value
        })
    }

    return{
        errors,
        handleInsert,
        onChange,
        resetPassword,
        setRecoverPassword
    }
}