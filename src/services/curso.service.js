import cursoRepository from "../repository/curso.repository.js";
import db from "../config/database.js";

async function createCursoService(novoCurso) {
    const cursoSalvo  = await cursoRepository.createCursoRepository(novoCurso);

    if (!cursoSalvo) {
        throw new Error("Erro ao criar novo curso!");
    }

    return cursoSalvo;
}

async function readALLCursosService() {
    const cursos = await cursoRepository.readALLCursosRepository();

    return cursos;
}

export default {
    createCursoService,
    readALLCursosService
}