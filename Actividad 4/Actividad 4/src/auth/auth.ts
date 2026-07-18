import { rl } from "../utils/readline";

const USUARIO_VALIDO = "admin";
const CONTRASENA_VALIDA = "1234";

export async function login(): Promise<void> {

    let acceso = false;

    do {

        console.log("\n===== INICIO DE SESIÓN =====");

        const usuario = await rl.question("Usuario: ");
        const contrasena = await rl.question("Contraseña: ");

        if (usuario === USUARIO_VALIDO && contrasena === CONTRASENA_VALIDA) {

            acceso = true;
            console.clear();

        } else {

            console.log("Usuario o contraseña incorrectos, intente de nuevo.");

        }

    } while (!acceso);

}
