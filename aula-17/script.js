let perguntas = [];
let atual = 0;
let pontos = 0;
let respondeu = false;

const elInicio = document.querySelector('#inicio');
const elQuiz = document.querySelector('#quiz');
const elResultado = document.querySelector('#resultado');
const elProgresso = document.querySelector('#progresso');
const elPergunta = document.querySelector('#pergunta');
const elOpcoes = document.querySelector('#opcoes');
const btnIniciar = document.querySelector('#btnIniciar');

async function buscarPerguntas() {
    const url = 'https://opentdb.com/api.php?amount=10&type=multiple';
    try {
        const res = await fetch(url);
        const data = await res.json();
        perguntas = data.results;
    } catch (erro) {
        alert('Erro ao carregar perguntas. Tente novamente.');
    }
}

function embaralhar(array) {
    return array.sort(() => Math.random() - 0.5);
}

function getAlternativas(pergunta) {
    const todas = [...pergunta.incorrect_answers, pergunta.correct_answer];
    return embaralhar(todas);
}

function decodificarHTML(texto) {
    const el = document.createElement('textarea');
    el.innerHTML = texto;
    return el.value;
}

function exibirPergunta() {
    respondeu = false;
    const p = perguntas[atual];
    const alternativas = getAlternativas(p);

    elProgresso.textContent = `${atual + 1} / ${perguntas.length}`;
    elPergunta.textContent = decodificarHTML(p.question);

    elOpcoes.innerHTML = '';
    alternativas.forEach((alt) => {
        const btn = document.createElement('button');
        btn.textContent = decodificarHTML(alt);
        btn.className = 'opcao';
        btn.dataset.resposta = alt;
        elOpcoes.appendChild(btn);
    });
}

elOpcoes.addEventListener('click', (e) => {
    if (!e.target.classList.contains('opcao')) return;
    if (respondeu) return;

    respondeu = true;
    const resposta = e.target.dataset.resposta;
    const correta = perguntas[atual].correct_answer;

    const botoes = elOpcoes.querySelectorAll('.opcao');
    botoes.forEach((btn) => {
        btn.classList.add('desabilitada');
        if (btn.dataset.resposta === correta) {
            btn.classList.add('correta');
        }
    });

    if (resposta === correta) {
        pontos++;
    } else {
        e.target.classList.add('errada');
    }

    setTimeout(() => {
        atual++;
        if (atual < perguntas.length) {
            exibirPergunta();
        } else {
            exibirResultado();
        }
    }, 1200);
});

function exibirResultado() {
    elQuiz.hidden = true;
    elResultado.hidden = false;

    const total = perguntas.length;
    const pct = Math.round((pontos / total) * 100);

    let msg = 'Tente novamente!';
    if (pct >= 80) msg = 'Excelente!';
    else if (pct >= 60) msg = 'Bom trabalho!';

    elResultado.innerHTML = `
        <h2>${msg}</h2>
        <p>${pontos} de ${total} (${pct}%)</p>
        <button id="btnReiniciar">Jogar novamente</button>
    `;

    document.querySelector('#btnReiniciar').addEventListener('click', async () => {
        atual = 0;
        pontos = 0;
        respondeu = false;
        elResultado.hidden = true;
        elQuiz.hidden = false;
        elPergunta.textContent = 'Carregando...';
        elOpcoes.innerHTML = '';
        await buscarPerguntas();
        exibirPergunta();
    });
}

btnIniciar.addEventListener('click', async () => {
    btnIniciar.textContent = 'Carregando...';
    btnIniciar.disabled = true;

    await buscarPerguntas();

    if (perguntas.length > 0) {
        elInicio.hidden = true;
        elQuiz.hidden = false;
        exibirPergunta();
    }

    btnIniciar.textContent = 'Iniciar';
    btnIniciar.disabled = false;
});
