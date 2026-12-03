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

async function deleteCursoService(id) {
    const mensagemRetorno = await cursoRepository.deleteCursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error(`Erro ao excluir curso com id ${id}`);
    }

    return mensagemRetorno;
}

async function updateCursoService(id, cursoAtualizado) {
    const cursoRetorno = await cursoRepository.updateCursoRepository(id, cursoAtualizado);

    if (!cursoRetorno) {
        throw new Error(`Erro ao atualizar curso com id ${id}`);
    }

    return cursoRetorno;
}

export default {
    createCursoService,
    readALLCursosService,
    deleteCursoService,
    updateCursoService
}