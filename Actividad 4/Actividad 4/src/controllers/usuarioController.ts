import { Request, Response } from "express";
import { UsuarioService } from "../services/usuarioService";
import { esCorreoValido } from "../utils/validaciones";
import { Rol } from "../models/rol";
import { Estado } from "../models/estado";

const service = new UsuarioService();

export async function listarUsuarios(req: Request, res: Response) {

    const usuarios = await service.listar();

    res.status(200).json(usuarios);

}

export async function buscarUsuario(req: Request, res: Response) {

    const id = Number(req.params.id);

    const usuario = await service.buscar(id);

    if (!usuario) {

        res.status(404).json({ mensaje: "Usuario no encontrado" });
        return;

    }

    res.status(200).json(usuario);

}

export async function agregarUsuario(req: Request, res: Response) {

    const { id, nombre, correo, edad, rol, estado } = req.body;

    if (!id || !nombre || !correo || !edad || !rol || !estado) {

        res.status(400).json({ mensaje: "Faltan campos obligatorios: id, nombre, correo, edad, rol, estado" });
        return;

    }

    if (!esCorreoValido(correo)) {

        res.status(400).json({ mensaje: "Correo inválido. Solo se aceptan dominios gmail.com, outlook.com o yahoo.com" });
        return;

    }

    const creado = await service.agregar({
        id: Number(id),
        nombre,
        correo,
        edad: Number(edad),
        rol: String(rol).toUpperCase() as Rol,
        estado: String(estado).toLowerCase() as Estado
    });

    if (!creado) {

        res.status(409).json({ mensaje: `Ya existe un usuario con id ${id}` });
        return;

    }

    res.status(201).json({ mensaje: "Usuario agregado" });

}

export async function actualizarUsuario(req: Request, res: Response) {

    const id = Number(req.params.id);
    const { nombre, correo, edad, rol, estado } = req.body;

    if (!nombre || !correo || !edad || !rol || !estado) {

        res.status(400).json({ mensaje: "Faltan campos obligatorios: nombre, correo, edad, rol, estado" });
        return;

    }

    if (!esCorreoValido(correo)) {

        res.status(400).json({ mensaje: "Correo inválido. Solo se aceptan dominios gmail.com, outlook.com o yahoo.com" });
        return;

    }

    const actualizado = await service.actualizar({
        id,
        nombre,
        correo,
        edad: Number(edad),
        rol: String(rol).toUpperCase() as Rol,
        estado: String(estado).toLowerCase() as Estado
    });

    if (!actualizado) {

        res.status(404).json({ mensaje: "Usuario no encontrado" });
        return;

    }

    res.status(200).json({ mensaje: "Usuario actualizado" });

}

export async function eliminarUsuario(req: Request, res: Response) {

    const id = Number(req.params.id);

    const eliminado = await service.eliminar(id);

    if (!eliminado) {

        res.status(404).json({ mensaje: "Usuario no encontrado" });
        return;

    }

    res.status(200).json({ mensaje: "Usuario eliminado" });

}
