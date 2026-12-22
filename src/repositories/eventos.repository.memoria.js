export class EventosRepository {
    constructor(locaisRepo) {
        this.locaisRepo = locaisRepo;
        this.eventos = [];
        this.proximoId = 1;
    }

    async listarTodos() {
        const lista = [];
        for (const evento of this.eventos) {
            const local = await this.locaisRepo.buscarPorId(evento.localId);
            lista.push({ ...evento, local });
        }
        return lista;
    }

    async buscarPorId(id) {
        return this.eventos.find((item) => item.id === id ?? null);
    }

    async criar(dados) {
        const evento = { id: this.proximoId++, ...dados };
        this.eventos.push(evento);
        return evento;
    }
}