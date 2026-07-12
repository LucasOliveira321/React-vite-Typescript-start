import { BuyerType } from "../../enums/buyerType.enum";
import { OperationRegion } from "../../enums/operationRegion.enum";
import { TypeBlock } from "../../enums/typeBlock.enum";

export function mandatoryTranslated(mandatory:string | null) : string {
    if(mandatory == BuyerType.REUSE) return 'Reuso';
    else if(mandatory == BuyerType.RECYCLING) return 'Reciclagem';
    else if(mandatory == BuyerType.BOTH) return 'Reuso e Reciclagem';
    else if(mandatory === null) return 'Não Obrigatório';
    else return 'Não definido';
}

export function typeDocumentTranslated(typeDocument:string | null) : string {
    if(typeDocument == 'AUCTION') return 'Oferta';
    else if(typeDocument == 'COMPANY') return 'Empresa';
    else if(typeDocument == 'VEHICLE') return 'Veículo';
    else if(typeDocument == 'USER') return 'Usuário';
    else if(typeDocument == 'COLLECTION') return 'Coleta';
    else return 'Não definido';
}

export function operationRegionTranslated(operation:string | null) : string {
    if(operation == OperationRegion.NATIONAL) return 'Nacional';
    else if(operation == OperationRegion.INTERNATIONAL) return 'Internacional';
    else return 'Não definido';
}

export function typeBlockTranslated(typeBlock:string | null) : string {
    if(typeBlock == TypeBlock.ACCESS) return 'Acessar';
    else if(typeBlock == TypeBlock.NO_BLOCKAGE || typeBlock === null) return 'Sem Bloqueios';
    else if(typeBlock == TypeBlock.OFFER) return 'Ofertar Lance';
    else if(typeBlock === TypeBlock.VIEW_LOTS) return 'Visualizar Lotes';
    else return 'Não definido';
}

export function saleRequestStatusTranslated(status:string | null) : string {
    if(status == 'WAIT_ST1') return 'Etapa 1';
    else if(status == 'WAIT_ST2') return 'Etapa 2';
    else if(status == 'WAIT_ST3') return 'Etapa 3';
    else return '';
}