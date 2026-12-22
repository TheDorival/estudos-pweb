export class LocaisRepository {
    constructor() {
        this.locais = [];
        this.proximoId = 1;
    }

    async listarTodos() {
        return this.locais;
    }

    async buscarPorId(id) {
        return this.locais.find((item) => item.id === id ?? null);
    }

    async criar(dados) {
        const local = { id: this.proximoId++, ...dados };
        this.locais.push(local);
        return local;
    }
}