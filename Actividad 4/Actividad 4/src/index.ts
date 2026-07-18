import { menu } from "./menu/menu";
import { login } from "./auth/auth";

async function main(){

    await login();

    await menu();

}

main();