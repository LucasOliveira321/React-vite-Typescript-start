import '../styles/LoginScreen.module.css';
import FirstScreen from '../../firstScreen';
import styles from '../styles/LoginScreen.module.css';
import { useRecoverPassword } from '../hooks/useRecoverPassword';
import { lazy, useState } from 'react';
import SuspenseReact from '../../../shared/components/Suspense/SuspenseReact';

const Button = lazy(() => import('../../../shared/components/buttons/button/Button'));
const Input = lazy(() => import('../../../shared/components/inputs/input/Input'));
const HorizontalLogo = lazy(() => import('../../../shared/components/images/HorizontalLogo'));

const RecoverPassword = () => {
    const [isLoading, setLoading] = useState<boolean>(false);

    // HOOKS
    const { errors,
            handleInsert,
            onChange,
            recoverPassword } = useRecoverPassword();

    return(
        <SuspenseReact>
            {isLoading && <FirstScreen/>}
            <div className={styles.loginContainer}>
                <div className={styles.loginBox}>
                    <form className={styles.div_logo} onSubmit={(event) => handleInsert(event, setLoading)}>
                        <HorizontalLogo style={{width:'320px'}}/>
                        <h1 className={styles.title}>RECUPERAR SENHA</h1>
                        <p className={styles.small}>Preencher seu email para receber o link de recuperar senha</p>
                        <div>
                            <Input label='Email' 
                                margin="0px 0px 16px 0px" 
                                type='email' 
                                id='email' 
                                placeholder='Email' 
                                onChange={(event) => onChange(event,'email')} 
                                value={recoverPassword.email}/>
                            {errors.email && <p style={{color: 'red', fontWeight: 500}}>{errors.email}</p>}
                            <Input label='Confirmar email' 
                                margin="0px 0px 16px 0px" 
                                type='email' 
                                id='emailConfirmation' 
                                placeholder='Confirmar email' 
                                onChange={(event) => onChange(event,'emailConfirmation')} 
                                value={recoverPassword.emailConfirmation}/>
                            {errors.emailConfirmation && <p style={{color: 'red', fontWeight: 500}}>{errors.emailConfirmation}</p>}
                        </div>
                        <Button text='ENVIAR' 
                            type='submit' 
                            id='send'/>
                    </form>
                </div>
            </div>
        </SuspenseReact>
    )
}

export default RecoverPassword;