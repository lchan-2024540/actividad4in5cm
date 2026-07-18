const DOMINIOS_VALIDOS = ["gmail.com", "outlook.com", "yahoo.com"];

export function esCorreoValido(correo: string): boolean {

    const partes = correo.split("@");

    if (partes.length !== 2) {

        return false;

    }

    const dominio = partes[1].toLowerCase();

    return DOMINIOS_VALIDOS.includes(dominio);

}
