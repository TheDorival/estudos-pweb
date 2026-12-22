const inteiroPositivo = (v) => Number.isInteger(v) && v > 0;

export function validarLocal(req, res, next) {
    const { nome, cidade } = req.body;
    const erros = [];
    if (!nome) erros.push("nome é obrigatorio");
    if (!cidade) erros.push("cidade é obrigatoria");
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}

export function errosDoEvento({ titulo, data, vagas, localId }) {
    const erros = [];
    if (!titulo) erros.push('titulo e obrigatorio');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) erros.push('data deve ser AAAA-MM-DD');
    if (!inteiroPositivo(vagas)) erros.push('vagas deve ser inteiro maior que zero');
    if (!inteiroPositivo(localId)) erros.push('localId invalido');
    return erros;
}

export function validarEvento(req, res, next) {
    const erros = errosDoEvento(req.body);
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}
