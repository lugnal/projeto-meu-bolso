export function FormatCurrency(value) {
    return (Number(value) || 0).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}

export function ParseCurrency(value) {
    return Number(String(value).replace(',','.'));
}

export function FormatDate(value) {
    return value ? new Date(value).toLocaleDateString('pt-BR') : '';
}
