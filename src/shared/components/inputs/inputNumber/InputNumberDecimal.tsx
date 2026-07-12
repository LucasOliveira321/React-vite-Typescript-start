import { memo, useEffect, useState, useRef } from "react";
import styles from '../input/Input.module.css';

interface InputNumberDecimalProps {
    label: string;
    value: string | number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    id?: string;
    placeholder?: string;
    margin?: string;
    type?: string;
}

const InputNumberDecimal = ({ 
    label, 
    type = 'text', 
    id, 
    placeholder, 
    onChange, 
    value, 
    margin 
}: InputNumberDecimalProps) => {
    const [displayValue, setDisplayValue] = useState<string>('0,00');
    const inputRef = useRef<HTMLInputElement>(null);
    const cursorPosition = useRef<number>(0);

    const formatForDisplay = (num: number | string): string => {
        const numStr = typeof num === 'string' ? num.replace(',', '.') : String(num);
        const number = parseFloat(numStr) || 0;
        return number.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    useEffect(() => {
        const formatted = formatForDisplay(value);
        setDisplayValue(formatted);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target;
        const rawValue = input.value.replace(/\D/g, '');
        
        cursorPosition.current = input.selectionStart || 0;

        const paddedValue = rawValue.padStart(3, '0');
        const integerPart = paddedValue.slice(0, -2);
        const decimalPart = paddedValue.slice(-2);
        const numericValue = parseFloat(`${integerPart}.${decimalPart}`);

        const formattedValue = numericValue.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        setDisplayValue(formattedValue);
        
        if (onChange) {
            const event = {
                ...e,
                target: {
                    ...e.target,
                    value: numericValue.toString()
                }
            };
            onChange(event as React.ChangeEvent<HTMLInputElement>);
        }

        requestAnimationFrame(() => {
            if (inputRef.current) {
                let newPosition = cursorPosition.current;

                if (cursorPosition.current <= formattedValue.indexOf(',')) {
                    const digitsBeforeCursor = input.value.slice(0, cursorPosition.current).replace(/\D/g, '').length;
                    newPosition = formattedValue.length - 2 - digitsBeforeCursor;
                }

                newPosition = Math.max(newPosition, 0);
                
                inputRef.current.setSelectionRange(newPosition, newPosition);
            }
        });
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        e;
        if (inputRef.current) {
            const length = displayValue.length;
            inputRef.current.setSelectionRange(0, length - 3);
        }
    };

    return (
        <div className={styles.div_input} style={{ margin }}>
            <label className={styles.label_input}>{label}</label>
            <input
                ref={inputRef}
                className={styles.input}
                type={type}
                name={id}
                id={id}
                placeholder={placeholder}
                onChange={handleChange}
                onFocus={handleFocus}
                value={displayValue}
            />
        </div>
    );
};

export default memo(InputNumberDecimal);