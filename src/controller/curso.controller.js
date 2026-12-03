import cursoService from "../services/curso.service.js";

async function createCursoController(request, response) {
    const novoCurso = request.body;

    try {
        const cursoSalvo = await cursoService.createCursoService(novoCurso);

        response.status(201).send(cursoSalvo);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

async function readALLCursosController(request, response) {
    try {
        const cursos = await cursoService.readALLCursosService();

        response.status(200).send(cursos);
    } catch(error) {
        response.status(404).send(error.message);
    }
}

async function deleteCursoController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await cursoService.deleteCursoService(id);

        response.status(200).send(retorno);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

async function updateCursoController(request, response) {
    const { id } = request.params;
    const cursoAtualizado = request.body;

    try {
        const cursoRetorno = await cursoService.updateCursoService(id, cursoAtualizado);

        response.status(200).send(cursoRetorno);
    } catch(error) {
        response.status(400).send(error.message);
    }
}

export default {
    createCursoController,
    readALLCursosController,
    deleteCursoController,
    updateCursoController
}       
