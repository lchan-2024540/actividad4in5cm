import { Router, Request, Response } from "express";

const USUARIO_VALIDO = "admin";
const CONTRASENA_VALIDA = "1234";

export const authRouter = Router();

authRouter.post("/login", (req: Request, res: Response) => {

    const { usuario, contrasena } = req.body;

    if (usuario === USUARIO_VALIDO && contrasena === CONTRASENA_VALIDA) {

        res.status(200).json({ mensaje: "Acceso concedido" });
        return;

    }

    res.status(401).json({ mensaje: "Usuario o contraseña incorrectos" });

});
