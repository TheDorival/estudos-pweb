export function middlewareDeErro(err, req, res, next) {
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ erro: status >= 500 ? 'erro interno' : err.message });
};
