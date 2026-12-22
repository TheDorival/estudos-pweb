import express from "express";

// app e json
const app = express();
app.use(express.json());

// variaveis
const locais = []; // lista com todos os locais
let proximoId = 1; // id atual

// rotas
app.get('/api/locais', (req, res) => {
    res.json(locais);
});

app.get('/api/locais/:id', (req, res) => {
    const id = Number(req.params.id);
    const local = locais.find((item) => item.id === id);
    if (!local) return res.status(404).json({ erro: "local inexistente" });
    res.json(local);
});

// porta
app.listen(3000, () => console.log('http://localhost:3000'));