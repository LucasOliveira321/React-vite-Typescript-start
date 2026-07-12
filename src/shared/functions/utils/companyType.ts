export function companyType(type:string): string{
    if(type == 'RECYCLING') return 'Reciclagem';
    else if(type == 'BOTH') return 'Reciclagem e Reuso';
    else if(type == 'REUSE') return 'Reuso';
    else return 'Tipo Desconhecido';
}