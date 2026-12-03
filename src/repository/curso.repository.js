import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS curso(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome  TEXT  NOT NULL UNIQUE,
        area TEXT NOT NULL,
        nivel  TEXT  NOT NULL,
        modalidade  TEXT  NOT NULL

    )
`);

function createCursoRepository(novoCurso) {
    return new Promise((resolve, reject) => {
        const {
            nome,
            area,
            nivel,
            modalidade
        } = novoCurso;

        db.run(
            `INSERT INTO curso(nome, area, nivel, modalidade)
            VALUES(?,?,?,?)`,
            [nome, area, nivel, modalidade],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoCurso);
                }
            }
        )
    });
}

function readALLCursosRepository() {
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM curso`, [], (error, rows) => {
            if (error) {
                reject(error);
            } else {
                resolve(rows);
            }
        });
    });
}

function deleteCursoRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(`DELETE FROM curso WHERE id = ?`, [id], 
            function (error) {
             if (error) {
                reject(error);
             } else {
                resolve({
                    message: `Curso com id ${id} excluído com sucesso!`
                });
            }
        });
    });
}

export default {
    createCursoRepository,
    readALLCursosRepository,
    deleteCursoRepository
}
