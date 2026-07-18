import express from "express";
import { usuarioRouter } from "./routes/usuarioRoutes";
import { authRouter } from "./routes/authRoutes";

const app = express();
const PUERTO = 3000;

app.use(express.json());

app.use("/api/usuarios", usuarioRouter);
app.use("/api/auth", authRouter);

app.listen(PUERTO, () => {

    console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
    console.log("Endpoints disponibles:");
    console.log("  POST   /api/auth/login");
    console.log("  GET    /api/usuarios");
    console.log("  GET    /api/usuarios/:id");
    console.log("  POST   /api/usuarios");
    console.log("  PUT    /api/usuarios/:id");
    console.log("  DELETE /api/usuarios/:id");

});
