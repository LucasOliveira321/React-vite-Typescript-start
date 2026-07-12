export const convertNumberToMoney = (value: number): string => {
    if(value) return value.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'});
    else return 'R$ 0,00'
};