import { memo } from 'react';
import logo from '../../../../public/LOGO.png';

interface LogoProps {
    style?: any
}

const HorizontalLogo = ({ style }: LogoProps) => {
  return <img src={logo} alt="Logo" style={style}/>;
};

export default memo(HorizontalLogo);