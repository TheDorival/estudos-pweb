import { Router } from "express";

export function criarRotas() {
    const router = Router();
    router.get('/api/locais', (req, res) => res.json([]));
    return router;
}