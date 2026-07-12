import React, { lazy, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import '../styles/LoginScreen.module.css';
import styles from '../styles/LoginScreen.module.css';
import SuspenseReact from '../../../shared/components/Suspense/SuspenseReact';
import FirstScreen from '../../firstScreen';
import { LimitedContainer } from '../../../shared/components/styles/limited.styled';
import { useResetPassword } from '../hooks/useResetPassword';

const Input = lazy(() => import('../../../shared/components/inputs/input/Input'));
const Button = lazy(() => import('../../../shared/components/buttons/button/Button'));
const HorizontalLogo = lazy(() => import('../../../shared/components/images/HorizontalLogo'));

const ResetPassword: React.FC = () => {
    const [isLoading, setLoading] = useState<boolean>(false);
    const location = useLocation();

    // HOOKS
    const { errors,
            handleInsert,
            onChange,
            resetPassword,
            setRecoverPassword} = useResetPassword();
    
    // EVENTS
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const email = queryParams.get('email');
        const token = queryParams.get('token');

        if (email || token) {
            setRecoverPassword({
                ...resetPassword,
                email: email ?? resetPassword.email,
                forgotten_password_token: token ?? resetPassword.forgotten_password_token,
            });
        }
    }, [location.search]);

    useEffect(() => {
        if(resetPassword.password) checkPasswordCriteria(resetPassword.password);
    }, [resetPassword.password]);

    // PASSWORD VALIDATION
    const [passwordCriteria, setPasswordCriteria] = useState({
        minLength: false,
        hasUpperCase: false,
        hasNumber: false,
        hasSpecialChar: false,
    });

    const checkPasswordCriteria = (password: string) => {
        setPasswordCriteria({
            minLength: password.length >= 8,
            hasUpperCase: /[A-Z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        });
    };

    return (
        <SuspenseReact>
            {isLoading && <FirstScreen/>}
            <div className={styles.loginContainer}>
                <div className={styles.loginBox}>
                    <form className={styles.div_logo} onSubmit={(event) => handleInsert(event, setLoading)}>
                        <HorizontalLogo style={{width:'320px'}}/>
                        <h1 className={styles.title}>REDEFINIR SENHA</h1>
                        <p className={styles.small}>Preencher sua nova senha</p>
                        <div>
                            <Input label='Senha' 
                                type='password'
                                margin="0px 0px 16px 0px" 
                                id='password' 
                                placeholder='Senha' 
                                onChange={(event) => onChange(event, 'password')} 
                                value={resetPassword.password}/>
                            {errors.password && <p style={{color: 'red', fontWeight: 500}}>{errors.password}</p>}
                            <LimitedContainer width={400}>
                                <ul>
                                    <small className={styles.small}>
                                        <b>Sua senha deve conter:</b>
                                    </small>
                                    <li style={{ color: passwordCriteria.minLength ? 'green' : 'red' }}>
                                        <small className={styles.small}>Mínimo 8 dígitos</small>
                                    </li>
                                    <li style={{ color: passwordCriteria.hasUpperCase ? 'green' : 'red' }}>
                                        <small className={styles.small}>Pelo menos 1 letra maiúscula</small>
                                    </li>
                                    <li style={{ color: passwordCriteria.hasNumber ? 'green' : 'red' }}>
                                        <small className={styles.small}>Pelo menos 1 número</small>
                                    </li>
                                    <li style={{ color: passwordCriteria.hasSpecialChar ? 'green' : 'red' }}>
                                        <small className={styles.small}>
                                            Pelo menos 1 caractere especial, exemplo: #,@,$,%,-,!,&,:,?,;
                                        </small>
                                    </li>
                                </ul>
                            </LimitedContainer>
                            <Input label='Confirmar senha'
                                type='password' 
                                margin="0px 0px 16px 0px" 
                                id='passwordConfirmation' 
                                placeholder='Confirmar senha' 
                                onChange={(event) => onChange(event, 'password_confirmation')} 
                                value={resetPassword.password_confirmation}/>
                            {errors.password_confirmation && <p style={{color: 'red', fontWeight: 500}}>{errors.password_confirmation}</p>}
                            {errors.forgotten_password_token && <p style={{color: 'red', fontWeight: 500}}>{errors.forgotten_password_token}</p>}
                            {errors.email && <p style={{color: 'red', fontWeight: 500}}>{errors.email}</p>}
                        </div>
                        <Button text='REDEFINIR' 
                            type='submit' 
                            id='reset' />
                    </form>
                </div>
            </div>
        </SuspenseReact>
    )
}

export default ResetPassword;