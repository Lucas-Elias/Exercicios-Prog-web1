const Tarefa = require('../models/tarefaModel');

exports.listar = (req, res) => {
    res.json(Tarefa.listarTodas());
};

exports.buscar = (req, res) => {
    const tarefa = Tarefa.buscarPorId(Number(req.params.id));
    if (!tarefa) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json(tarefa);
};

exports.criar = (req, res) => {
    if (!req.body.titulo) {
        return res.status(400).json({ erro: "Título é obrigatório" });
    }
    const nova = Tarefa.criar(req.body);
    res.status(201).json(nova);
};

exports.atualizar = (req, res) => {
    const tarefa = Tarefa.atualizar(Number(req.params.id), req.body);
    if (!tarefa) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json(tarefa);
};

exports.remover = (req, res) => {
    const removida = Tarefa.remover(Number(req.params.id));
    if (!removida) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json({ mensagem: "Tarefa removida" });
};
