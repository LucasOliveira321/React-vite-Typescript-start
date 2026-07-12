import { lazy, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import '../styles/LoginScreen.module.css';
import FirstScreen from '../../firstScreen';
import SuspenseReact from '../../../shared/components/Suspense/SuspenseReact';
import styles from '../styles/LoginScreen.module.css';
import { useRequests } from '../../../shared/hooks/useRequests';
import { LoginRoutesEnum } from '../routes';

const InputAD = lazy(() => import('../../../shared/components/inputs/inputAntd/InputAD'));
const InputPassword = lazy(() => import('../../../shared/components/inputs/inputPasswordAntd/InputPassword'));
const Button = lazy(() => import('../../../shared/components/buttons/button/Button'));
const HorizontalLogo = lazy(() => import('../../../shared/components/images/HorizontalLogo'));

const LoginScreen = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isLoading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    }
    const handlePassword = (event: React.ChangeEvent<HTMLInputElement>) => { 
        setPassword(event.target.value);
    }

    //  POST REQUEST
    const { authRequest } = useRequests();

    const handleLogin = () => {
        setLoading(true);
        authRequest({
            email: email,
            password: password
        }, navigate).then(() => setLoading(false));
    }

    return (
        <SuspenseReact>
            {isLoading && <FirstScreen/>}
            <div className={styles.loginContainer}>
                <div className={styles.loginBox}>
                    <HorizontalLogo style={{width:'320px'}}/>
                    <h1 className={styles.title}>Login</h1>
                    <InputAD label='Email' 
                        margin="0px 0px 16px 0px" 
                        type='email' 
                        id='email' 
                        placeholder='Email' 
                        onChange={handleEmail} 
                        value={email}/>
                    <InputPassword label='Senha' 
                        margin="0px 0px 16px 0px" 
                        type='password' 
                        id='password' 
                        onChange={handlePassword} 
                        value={password}/>
                    <Button text='ENTRAR' 
                        type='submit' 
                        id='login' 
                        onClick={() => handleLogin()}/>
                    <small className={styles.small}>Esqueci minha senha! <a href={LoginRoutesEnum.RECOVER_PASSWORD}><b>RECUPERAR SENHA</b></a></small>     
                </div>
            </div>
        </SuspenseReact>
    )
}

export default LoginScreen;