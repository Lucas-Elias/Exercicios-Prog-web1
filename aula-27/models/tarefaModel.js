let tarefas = [
    { id: 1, titulo: "Estudar Express", feita: false },
    { id: 2, titulo: "Criar API REST", feita: false },
    { id: 3, titulo: "Ler a documentação", feita: true }
];

let proximoId = 4;

function listarTodas() {
    return tarefas;
}

function buscarPorId(id) {
    return tarefas.find(t => t.id === id);
}

function criar(dados) {
    const nova = {
        id: proximoId++,
        titulo: dados.titulo,
        feita: false
    };
    tarefas.push(nova);
    return nova;
}

function atualizar(id, dados) {
    const tarefa = tarefas.find(t => t.id === id);
    if (!tarefa) return null;
    if (dados.titulo !== undefined) tarefa.titulo = dados.titulo;
    if (dados.feita !== undefined) tarefa.feita = dados.feita;
    return tarefa;
}

function remover(id) {
    const index = tarefas.findIndex(t => t.id === id);
    if (index === -1) return false;
    tarefas.splice(index, 1);
    return true;
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, remover };
