import { Router } from "express";
import { validarEvento, validarLocal } from "../middlewares/validacao.middleware";

export function criarRotas() {
    const router = Router();

    const locaisRepo = new LocaisRepositoryPrisma();
    const eventosRepo = new EventosRepositoryPrisma();
    const locais = new LocaisControllerPrisma(new LocaisService(locaisRepo));
    const eventos = new EventosControlerPrisma(new EventosService(eventosRepo, locaisRepo));

    router.get('/api/locais', locais.listar());
    router.post('/api/locais', validarLocal, locais.criar);
    router.get('/api/eventos', eventos.listar());
    router.post('/api/eventos', validarEvento, eventos.criar());

    return router;
}
