import { memo } from 'react';
import {ButtonStyled} from './button.styled';

interface ButtonProps{
    text: string;
    type: "button"|"submit"|"reset";
    id: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    color?: 'beige' | 'green';
    title?: string;
    margin?: string;
}

const Button = ({text, type, id, onClick, color, title, margin}: ButtonProps) => {
    return (
        <ButtonStyled key={id} 
            id={id} 
            type={type} 
            onClick={onClick}
            color={color}
            title={title}
            margin={margin}>
                {text}
        </ButtonStyled>
    )
    
}

export default memo(Button);