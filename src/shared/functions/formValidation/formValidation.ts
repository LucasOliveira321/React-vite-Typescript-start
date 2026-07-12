import { DefineNextStep } from "../../dto/DefineNextStep.dto";
import { ModifyTransition } from "../../dto/ModifyTransition.dto";
import { InsertCompany } from "../../dto/InsertCompany.dto";
import { InsertDefineWinner } from "../../dto/InsertDefineWinner.dto";
import { InsertSaleRequests } from "../../dto/InsertSaleRequests.dto";
import { InsertUser } from "../../dto/InsertUser.dto";
import { RecoverPassword } from "../../dto/RecoverPassword.dto";
import { ResetPassword } from "../../dto/ResetPassword.dto";
import { isCNPJValid } from "../utils/cnpj";
import { isPasswordValid } from "../utils/isPasswordValid";
import { FilterInfo } from "../../dto/FilterInfo.dto";
import { UpdateTransitions } from "../../dto/UpdateTransitions.dto";
import { InsertCompanyConsumer } from "../../dto/InsertCompanyConsumer.dto";
import { InsertRoles } from "../../dto/InsertRoles.dto";
import { InsertAuthority } from "../../dto/InsertAuthority.dto";
import { InsertAuthorityForRole } from "../../dto/InsertAuthorityForRole.dto";
import { UpdateAuthority } from "../../dto/UpdateAuthority.dto";
import { InsertPath } from "../../dto/InsertPath.dto";
import { InsertUserTransition } from "../../dto/InsertUserTransition.dto";
import { InsertDocuments } from "../../dto/InsertDocuments.dto";
import { UpdateDocuments } from "../../dto/UpdateDocuments.dto";
import { InsertOrganization } from "../../dto/InsertOrganizaiton.dto";
import { InsertCompanyGroup } from "../../dto/InsertCompanyGroup.dto";
import { MoveCompanyInGroup } from "../../dto/MoveCompanyInGroup.dto";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateCompany = (company: InsertCompany): Partial<InsertCompany> => {
    const errors: Partial<InsertCompany> = {};

    if(company.business_name == '' || company.business_name == undefined || company.business_name.length < 2) errors.business_name = 'Precisa ser preenchido, mínimo 2 digitos';
    if(company.legal_name == '' || company.legal_name == undefined || company.legal_name.length < 2) errors.legal_name = 'Precisa ser preenchido, mínimo 2 digitos';
    if(company.tax_id == undefined || !isCNPJValid(company.tax_id)) errors.tax_id = "CNPJ inválido";
    if(company.address_line == '' || company.address_line == undefined || company.address_line.length < 5) errors.address_line = 'Precisa ser preenchido o enderço completo';
    if(company.uf == '' || company.uf == undefined || company.uf.length != 2) errors.uf = 'Precisa ser preenchido';
    if(company.type == '' || company.type == undefined) errors.type = 'Precisa ser preenchido';

    return errors;
}

export const validateUser = (user: InsertUser): Partial<InsertUser> => {
    const errors: Partial<InsertUser> = {};

    if(user.first_name == '' || user.first_name == undefined || user.first_name.length < 3) errors.first_name = 'Precisa ser preenchido, mínimo 3 digitos';
    if(user.last_name == '' || user.last_name == undefined || user.last_name.length < 2) errors.last_name = 'Precisa ser preenchido, mínimo 2 digitos';
    if(user.email == '' || user.email == undefined ||  !emailRegex.test(user.email)) errors.email = 'Precisa preencher, ex:( maria@exemplo.com )';
    if(user.uf == '' || user.uf == undefined || user.uf.length != 2) errors.uf = 'Precisa selecionar o estado';
    if(user.company_id == undefined || user.company_id == 0) errors.company_id = 'Selecionar uma empresa';
    if(user.role_id == '' || user.role_id == undefined || user.role_id == 0) errors.role_id = 'Precisa selecionar um cargo';


    return errors;
}

export const validateSaleRequests = (saleRequests: InsertSaleRequests): Partial<InsertSaleRequests> => {
    const errors: Partial<InsertSaleRequests> = {};

    if(saleRequests.user_id == '' || saleRequests.user_id == undefined) errors.user_id = 'Precisa ser selecionado';

    return errors;
}

export const validateWinner = (winner: InsertDefineWinner): Partial<InsertDefineWinner> => {
    const errors: Partial<InsertDefineWinner> = {};

    if(winner.winner_id == '' || winner.winner_id == undefined) errors.winner_id = 'Precisa definir um ganhador!';
    if(winner.definition == '' || winner.definition == undefined) errors.definition = 'Precisa definir uma ação!';
    if(winner.auction_id == '' || winner.auction_id == undefined) errors.auction_id = 'Precisa definir lote!';

    return errors;
}

export const validateRecoverPassword = (entry: RecoverPassword): Partial<RecoverPassword> => {
    const errors: Partial<RecoverPassword> = {};

    if(entry.email == '') errors.email = 'Informar o e-mail';
    if(entry.email && !emailRegex.test(entry.email)) errors.email = 'Não está no padrão de e-mail';
    if(entry.email != entry.emailConfirmation) errors.emailConfirmation = 'Os e-mails estão diferentes!';

    return errors;
}


export const validateResetPassword = (entry: ResetPassword): Partial<ResetPassword> => {
    const errors: Partial<ResetPassword> = {};

    if(entry.password == '') errors.password = 'Preencher senha';
    if(entry.password != undefined && !isPasswordValid(entry.password)) errors.password = 'Não atende aos critérios de senha';
    if(entry.password != entry.password_confirmation) errors.password_confirmation = 'As senhas estão diferentes!';
    if(entry.forgotten_password_token == '') errors.forgotten_password_token = 'Token não informado!';
    if(entry.email == '') errors.password = 'Email não foi definido';

    return errors;
}

export const validateNextStep = (obj: DefineNextStep): Partial<DefineNextStep> => {
    const errors: Partial<DefineNextStep> = {};

    if(obj.entity_request_ids == '' || obj.entity_request_ids?.length == 0 || obj.entity_request_ids === undefined) errors.entity_request_ids = 'Precisa configurar os lotes!';
    if(obj.trigger == '' || obj.trigger == undefined) errors.trigger = 'Precisa definir uma ação!';
    if(obj.auction_id == 0 || obj.auction_id == '' || obj.auction_id == undefined) errors.auction_id = 'Precisa definir o lote!';

    return errors;
}


export const validateModifyTransition = (obj: ModifyTransition): Partial<ModifyTransition> => {
    const errors: Partial<ModifyTransition> = {};

    if(obj.transition_id == undefined || obj.transition_id == '') errors.transition_id = 'Selecionar uma transição';
    if(obj.user_id == undefined || obj.user_id == '') errors.user_id = 'Selecionar um usuário';

    return errors;
}

export const validateFilterInfo = (obj: FilterInfo): Partial<FilterInfo> => {
    const errors: Partial<FilterInfo> = {};

    if(obj.month == undefined || obj.month == '') errors.month = 'Selecionar um mês';
    if(obj.year == undefined || obj.year == '') errors.year = 'Selecionar um ano';

    return errors;
}

export const validateTransitionUpdated = (obj: UpdateTransitions): Partial<UpdateTransitions> => {
    const errors: Partial<UpdateTransitions> = {};

    if(
        obj.sla_target_day == '' &&
        obj.trigger_translated == '' &&
        obj.source_translated == '' &&
        obj.dest_translated == '' &&
        obj.conditions_translated == '' &&
        obj.before_translated == '' &&
        obj.after_translated == ''
    ) errors.sla_target_day = 'Modificar pelo menos um atributo!';

    return errors;
}

export const validateCompanyConsumer = (company: InsertCompanyConsumer): Partial<InsertCompanyConsumer> => {
    const errors: Partial<InsertCompanyConsumer> = {};

    if(company.business_name == '' || company.business_name == undefined || company.business_name.length < 2) errors.business_name = 'Precisa ser preenchido, mínimo 2 digitos';
    if(company.legal_name == '' || company.legal_name == undefined || company.legal_name.length < 2) errors.legal_name = 'Precisa ser preenchido, mínimo 2 digitos';
    if(company.tax_id == undefined || !isCNPJValid(company.tax_id)) errors.tax_id = "CNPJ inválido";
    if(company.address_line == '' || company.address_line == undefined || company.address_line.length < 5) errors.address_line = 'Precisa ser preenchido o enderço completo';
    if(company.uf == '' || company.uf == undefined || company.uf.length != 2) errors.uf = 'Precisa ser preenchido';

    return errors;
}

export const validateRole = (obj: InsertRoles): Partial<InsertRoles> => {
    const errors: Partial<InsertRoles> = {};

    if(obj.name == '' || obj.name == undefined || obj.name.length < 3) errors.name = 'Precisa ser preenchido, mínimo 3 digitos';

    return errors;
}

export const validateAuthority = (obj: InsertAuthority): Partial<InsertAuthority> => {
    const errors: Partial<InsertAuthority> = {};

    if(obj.path_id == '' || obj.path_id == undefined) errors.path_id = 'Precisa selecionar a URL';

    return errors;
}

export const validatePath = (obj: InsertPath): Partial<InsertPath> => {
    const errors: Partial<InsertPath> = {};
    const subpathRegex = /^\/[a-z-]+\/?([a-z0-9_-]+\/?)*$/i;

    if(obj.url == '' || obj.url == undefined || obj.url.length < 3) errors.url = 'Precisa ser preenchido, mínimo 3 digitos';
    if(obj.url != undefined && !subpathRegex.test(obj.url)) errors.url = 'Padrão não permitido! exemplo: "/caminho/rota"';

    return errors;
}

export const validateSetAuthorityForRole = (obj: InsertAuthorityForRole): Partial<InsertAuthorityForRole> => {
    const errors: Partial<InsertAuthorityForRole> = {};

    if(obj.role_id == '' || obj.role_id == undefined) errors.role_id = 'Precisa ser definido o cargo';
    if(obj.path_id == '' || obj.path_id == undefined) errors.path_id = 'Precisa ser definido a permissão';

    return errors;
}

export const validateUpdateAuthority = (obj: UpdateAuthority): Partial<UpdateAuthority> => {
    const errors: Partial<UpdateAuthority> = {};

    if(obj.authority_id == '' || obj.authority_id == undefined) errors.authority_id = 'Precisa ser definido uma Permissão';

    return errors;
}

export const validateUserTransition = (obj: InsertUserTransition): Partial<InsertUserTransition> => {
    const errors: Partial<InsertUserTransition> = {};

    if(obj.transition_id == '' || obj.transition_id == undefined) errors.transition_id = 'Precisa definir a transição!';
    if(obj.user_id == '' || obj.user_id == undefined) errors.user_id = 'Precisa definir o usuário!';

    return errors;
}

export const validateOrganization = (obj: InsertOrganization): Partial<InsertOrganization> => {
    const errors: Partial<InsertOrganization> = {};

    if(obj.name == '' || obj.name == undefined || obj.name.length < 3) errors.name = 'Precisa definir o nome (Mínimo 3 caracteries)!';

    return errors;
}

export const validateCompanyGroup = (obj: InsertCompanyGroup): Partial<InsertCompanyGroup> => {
    const errors: Partial<InsertCompanyGroup> = {};

    if(obj.name == '' || obj.name == undefined || obj.name.length < 3) errors.name = 'Precisa definir o nome (Mínimo 3 caracteries)!';
    if(obj.organization_id == '' || obj.organization_id == undefined || obj.organization_id == '0') errors.organization_id = 'Precisa selecionar uma organização!';

    return errors;
}

export const validateMoveCompanyInGroup = (obj: MoveCompanyInGroup): Partial<MoveCompanyInGroup> => {
    const errors: Partial<MoveCompanyInGroup> = {};

    if(obj.company_id == '' || obj.company_id == undefined || obj.company_group_id == '0') errors.company_id = 'Precisa selecionar empresa';
    if(obj.company_group_id == '' || obj.company_group_id == undefined || obj.company_group_id == '0') errors.company_group_id = 'Precisa selecionar grupo';

    return errors;
}

export const validateDocumentsInsert= (document: InsertDocuments): Partial<InsertDocuments> => {
    const errors: Partial<InsertDocuments> = {};
    
    if(document.name == '' || document.name == undefined || document.name.length < 3) errors.name = "Definir um nome (Mínimo 3 caracteres)";
    if(document.translated_name == '' || document.translated_name == undefined || document.translated_name.length < 3) errors.translated_name = "Definir um nome (Mínimo 3 caracteres)";
    if(document.description == '' || document.description == undefined || document.description.length < 5) errors.description = "Descrição com no mínimo 5 caracteres";
    if(document.type == '' || document.type == undefined) errors.type = "Definir o tipo do documento";
    if(document.type == 'COMPANY' && (document.mandatory == '' || document.mandatory == undefined)) errors.mandatory = "Definir a obrigatoriedade";
    if(document.region == '' || document.region == undefined) errors.region = "Definir a Nacionalidade";
    if(document.import_by == '' || document.import_by == undefined) errors.import_by = "Definir um responsável";
    if(document.type == 'COMPANY' && (document.tolerance_days_to_block_company == '' || document.tolerance_days_to_block_company == undefined)) errors.tolerance_days_to_block_company = "Definir uma tolerancia para bloquear a empresa";

    return errors;
}

export const validateDocuments = (document: UpdateDocuments): Partial<UpdateDocuments> => {
    const errors: Partial<UpdateDocuments> = {};

    if(document.document_id == '' || document.document_id == 0 ) errors.document_id = "Precisa definir um documento";
    if(document.description == '' && document.mandatory == '' && document.status == '') errors.document_id = "Nenhum atributo do documento foi alterado";

    return errors;
}