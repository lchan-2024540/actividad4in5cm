import { Router } from "express";
import {
    listarUsuarios,
    buscarUsuario,
    agregarUsuario,
    actualizarUsuario,
    eliminarUsuario
} from "../controllers/usuarioController";

export const usuarioRouter = Router();

// Mismas 5 operaciones que tenía el menú de consola (Agregar, Listar, Buscar, Actualizar, Eliminar)
usuarioRouter.post("/", agregarUsuario);
usuarioRouter.get("/", listarUsuarios);
usuarioRouter.get("/:id", buscarUsuario);
usuarioRouter.put("/:id", actualizarUsuario);
usuarioRouter.delete("/:id", eliminarUsuario);
