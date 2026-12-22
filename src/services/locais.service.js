import { AppError } from "./utils/AppError.js";

export class EventosService {
    constructor(repo) {
        this.repo = repo;
    }

    listar() {
        return this.repo.listarTodos();
    }

    async criar({ nome, cidade }) {
        this.repo.criar({ nome, cidade });
    }
}