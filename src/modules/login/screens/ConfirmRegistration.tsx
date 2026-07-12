import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import styles from '../styles/LoginScreen.module.css';
import FirstScreen from "../../firstScreen";
import Button from "../../../shared/components/buttons/button/Button";
import HorizontalLogo from "../../../shared/components/images/HorizontalLogo";
import { connectionAPIPut } from "../../../shared/functions/connection/connectionAPI";
import { URL_USER } from "../../../shared/constants/urls";
import { useGlobalReducer } from "../../../store/reducers/globalReducer/useGlobalReducer";
import { NotificationEnum } from "../../../shared/types/NotificationType";
import { LoginRoutesEnum } from "../routes";


const ConfirmRegistration: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setLoading] = useState<boolean>(false);
    const { setNotification } = useGlobalReducer();
    const [ searchParams ] = useSearchParams();
    const email = searchParams.get('email');
    const token = searchParams.get('token');
    const type = searchParams.get('type');

    const handleConfirm = async () => {
        setLoading(true);
        connectionAPIPut(`${URL_USER}/confirmation`, {email, token, type})
        .then(() => {
            setNotification('E-mail Confirmado', NotificationEnum.SUCCESS);
            setTimeout(() => navigate(LoginRoutesEnum.LOGIN), 1200)
        })
        .catch((error:Error) => {
            setNotification(error.message, NotificationEnum.ERROR);
        })
        .finally(() => setLoading(false));
    }

    return (
        <>
            {isLoading && <FirstScreen />}
            <div className={styles.loginContainer}>
                <div className={styles.loginBox}>
                    <HorizontalLogo style={{width:'320px'}}/>
                    <h1 className={styles.title}>Confirmar Registro</h1>
                    <small className={styles.small}>Confirmar apenas se reconhecer o cadastro!</small>
                    <Button text='CONFIRMAR'
                        type='submit'
                        id='login'
                        onClick={handleConfirm} />
                </div>
            </div>
        </>
    );
}

export default ConfirmRegistration;