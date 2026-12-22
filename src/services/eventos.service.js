import { AppError } from "./utils/AppError.js";

export class EventosService {
    constructor(repo, locaisRepo) {
        this.repo = repo;
        this.locaisRepo = locaisRepo;
    }

    listar() {
        return this.repo.listarTodos();
    }

    async criar({ titulo, data, vagas, localId }) {
        const local = await this.locaisRepo.buscarPorId(localId);
        if (!local) throw new AppError('local inexistente', 404);
        return this.repo.criar({ titulo, data, vagas, localId });
    }
}