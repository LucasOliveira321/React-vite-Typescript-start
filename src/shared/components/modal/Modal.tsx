import { useNavigate } from 'react-router-dom';
import styles from './Modal.module.css';
import { memo } from 'react';

interface ModalProps {
    isOpen?: boolean;
    onClose: () => void;
    title: string;
    content: string;
    urlRedirect?: string | undefined;
    reload?: boolean
}

const Modal = ({isOpen, onClose, title, content, urlRedirect, reload}:ModalProps) => {
    const navigate = useNavigate();

    if(!isOpen){
        return null;
    }

    const handleClose = () => {
        onClose();
        if(urlRedirect){
            navigate(urlRedirect)
        }
        if(reload){
            window.location.reload();
        }
    }
    return (
        <div className={styles.modal} onClick={handleClose}>
            <div className={styles.modal_content} onClick={(e) => e.stopPropagation()}>
                <span className={styles.close} onClick={handleClose}>&times;</span>
                <h2>{title}</h2>
                <div className={styles.separator}></div>
                <p>{content}</p>
            </div>
        </div>
    );
}

export default memo(Modal)

// HOW TO USE MODAL

// MODAL
// const [isOpenModal, setIsOpenModal] = useState(false);
// const closeModal = () => setIsOpenModal(false);
// const showLogs = () => {
//     setIsOpenModal(true);
// };


{/* <Button loading={true} text='ENTRAR' type='submit' id='login' onClick={showLogs}/> */}
{/* <Modal title='Modal' content='Conteudooooooo' isOpen={isOpenModal} onClose={closeModal}/> */}