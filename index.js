import express from "express";
// import { criarRotas } from "./routes/index.js";

// app
const app = express();

// json pelo express
app.use(express.json());

// router
// app.use('/', criarRotas());

// variaveis
const locais = []; // lista com todos os locais
let proximoId = 1; // id atual

// validação
function validarLocal(req, res, next) {
    const { nome, cidade } = req.body;
    const erros = [];
    if (!nome) erros.push("nome é obrigatorio");
    if (!cidade) erros.push("cidade é obrigatoria");
    if (erros.length > 0) return res.status(400).json({ erros });
    next();
}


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

app.post('/api/locais', validarLocal, (req, res) => {
    const { nome, cidade } = req.body;
    const local = { id: proximoId++, nome, cidade };
    locais.push(local);
    res.status(201).json(local);
});

app.delete('/api/locais/:id', (req, res) => {
    const posicao = locais.findIndex((item) => item.id === Number(req.params.id));
    if (posicao === -1) return res.status(404).json({ erro: "local inexistente" });
    locais.splice(posicao, 1);
    res.status(204).end();
});

app.put('/api/locais/:id', validarLocal, (req, res) => {
    const { nome, cidade } = req.body;
    const id = Number(req.params.id);
    const local = locais.find((item) => item.id === id);
    if (!local) return res.status(404).json({ erro: "erro interno" })
    local.nome = nome;
    local.cidade = cidade;
    res.status(200).json(local);
});

// rota não existe
app.use((req, res) => {
    res.status(404).json({ erro: "rota não encontrada" });
});

// erro interno, para quem chamar next(erro)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ erro: "erro interno" });
});


// porta
app.listen(3000, () => console.log('http://localhost:3000'));