import { Usuario } from "../models/usuario";
import { Rol } from "../models/rol";

export const usuarios: Usuario[] = [
  {
    id: 1,
    nombre: "Eduardo",
    correo: "eduardo@gmail.com",
    edad: 20,
    rol: Rol.ADMIN,
    estado: "activo"
  },

  {
    id: 2,
    nombre: "Ana",
    correo: "ana@outlook.com",
    edad: 22,
    rol: Rol.USER,
    estado: "inactivo"
  },
  {
    id: 3,
    nombre: "Emilio",
    correo: "emilio@yahoo.com",
    edad: 24,
    rol: Rol.USER,
    estado: "nulo"
  }

];