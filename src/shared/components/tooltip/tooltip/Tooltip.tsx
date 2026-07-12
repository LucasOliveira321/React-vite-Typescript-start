import TooltipAntd from 'antd/es/tooltip/index';
import styles from './Tooltip.module.css';
import { memo } from 'react';

interface TooltipProps{
    children: React.ReactNode;
    tooltip?: React.ReactNode;
    title?: string;
}

const Tooltip = ({children, tooltip, title}: TooltipProps) => {
    if(title){
        <TooltipAntd title={title}>
            {children}
        </TooltipAntd>
    }

    return (
        <div className={styles.container_tooltip}>
            <div className={styles.container_tooltip_external}>
                {tooltip}
            </div>
            {children}
        </div>

    )

}

export default memo(Tooltip);