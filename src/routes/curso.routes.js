import cursoController from "../controller/curso.controller.js";
import { Router } from "express";

const cursoRouter = Router();

cursoRouter.post("/cursos", cursoController.createCursoController);

cursoRouter.get("/cursos", cursoController.readALLCursosController);

export default cursoRouter;

