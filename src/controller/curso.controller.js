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
        response.status(500).send(error.message);
    }
}

export default {
    createCursoController,
    readALLCursosController
}       
