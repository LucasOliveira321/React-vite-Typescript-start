import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useGlobalReducer } from "../../../store/reducers/globalReducer/useGlobalReducer";
import { RecoverPassword } from "../../../shared/dto/RecoverPassword.dto";
import { validateRecoverPassword } from "../../../shared/functions/formValidation/formValidation";
import { NotificationEnum } from "../../../shared/types/NotificationType";
import { connectionAPIPost } from "../../../shared/functions/connection/connectionAPI";
import { URL_FORGOTTEN_PASSWORD } from "../../../shared/constants/urls";
import { LoginRoutesEnum } from "../routes";

export const useRecoverPassword = () => {
    const { setNotification } = useGlobalReducer();
    const navigate = useNavigate();
    const [errors, setErrors] = useState<Partial<RecoverPassword>>({});
    const [recoverPassword, setRecoverPassword] = useState<RecoverPassword>({
        email: '',
        emailConfirmation: ''
    });

    const handleInsert = async (e: React.FormEvent, setLoading: any) => {
        e.preventDefault();
        const validationForm = validateRecoverPassword(recoverPassword);
        if(Object.keys(validationForm).length > 0){
            setErrors(validationForm);
            return;
        }
        setErrors({});
        setLoading(true);
        connectionAPIPost(URL_FORGOTTEN_PASSWORD, recoverPassword)
        .then(() => {
            setNotification("Se o usuário tiver este email cadastrado, irá receber o link para redefinir a senha!", NotificationEnum.SUCCESS);
            navigate(LoginRoutesEnum.LOGIN);
        }).finally(() => setLoading(false));
    }

    // INPUT EVENT
    const onChange = (event: React.ChangeEvent<HTMLInputElement>, nameObject: string) => {
        setRecoverPassword({
            ...recoverPassword,
            [nameObject]: event.target.value
        })
    }
    return{
        errors,
        handleInsert,
        onChange,
        recoverPassword
    }
}