
export const isDocumentsType = (doc: any): doc is DocumentType => {
    return doc && typeof doc.translated_name === 'string';
};

export function isEmailValid(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return false;
    return true;
}

export function isPasswordValid(password: string): boolean {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/;
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;
    const hasNumber = /[0-9]/;

    if (password.length < minLength) return false;
    if (!hasUpperCase.test(password)) return false;
    if (!hasSpecialChar.test(password)) return false;
    if (!hasNumber.test(password)) return false;
    return true;
}

export function isWebSiteValid(url: string): boolean {
    const regex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/;
    return regex.test(url);
}

export function isCNPJValid(cnpj: string): boolean {
    cnpj = cnpj.replace(/[^\d]+/g, '');
    if (cnpj.length !== 14) return false;
    if (/^(\d)\1+$/.test(cnpj)) return false;

    const t = cnpj.length - 2;
    const d = cnpj.substring(t);
    const d1 = parseInt(d.charAt(0));
    const d2 = parseInt(d.charAt(1));
    const calc = (x: number) => {
        const n = cnpj.substring(0, x);
        let y = x - 7;
        let s = 0;
        for (let i = x; i >= 1; i--) {
            s += parseInt(n.charAt(x - i)) * y--;
            if (y < 2) y = 9;
        }
        return s;
    };
    const dv1 = (calc(t) % 11) < 2 ? 0 : 11 - (calc(t) % 11);
    const dv2 = (calc(t + 1) % 11) < 2 ? 0 : 11 - (calc(t + 1) % 11);

    return dv1 === d1 && dv2 === d2;
}

export function isZipCodeValid(zipCode: string): boolean {
    zipCode = zipCode.replace(/\D/g, '');
    if (zipCode.length !== 8) return false;
    const regex = /^[0-9]{8}$/;
    return regex.test(zipCode);
}

export function isPhoneValid(phone: string): boolean {
    const phoneRegex1 = /^\(\d{2}\) \d{5}-\d{4}$/;
    const phoneRegex2 = /^\(\d{2}\) \d{4}-\d{4}$/;
    
    if (!phoneRegex1.test(phone) && !phoneRegex2.test(phone)) {
        return false;
    }

    return true;
}