const API = '/api/produtos';
let token = localStorage.getItem('token');

atualizarUI();
carregarProdutos();

function atualizarUI() {
    document.getElementById('form-login').hidden = true;
    document.getElementById('form-registro').hidden = true;
    document.getElementById('painel-admin').hidden = !token;
    document.getElementById('btn-login').hidden = !!token;
    document.getElementById('btn-logout').hidden = !token;
}

function mostrarLogin() {
    document.getElementById('form-login').hidden = false;
    document.getElementById('form-registro').hidden = true;
}

function mostrarRegistro() {
    document.getElementById('form-login').hidden = true;
    document.getElementById('form-registro').hidden = false;
}

function logout() {
    token = null;
    localStorage.removeItem('token');
    atualizarUI();
}

document.getElementById('login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (!res.ok) {
            const err = await res.json();
            alert(err.erro || 'Erro no login');
            return;
        }

        const data = await res.json();
        token = data.token;
        localStorage.setItem('token', token);
        e.target.reset();
        atualizarUI();
    } catch (err) {
        alert('Erro de conexão');
    }
});

document.getElementById('registro').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    try {
        const res = await fetch('/api/auth/registrar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (!res.ok) {
            const err = await res.json();
            alert(err.erro || 'Erro no registro');
            return;
        }

        const data = await res.json();
        token = data.token;
        localStorage.setItem('token', token);
        e.target.reset();
        atualizarUI();
    } catch (err) {
        alert('Erro de conexão');
    }
});

document.getElementById('form-produto').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));
    dados.preco = Number(dados.preco);
    dados.estoque = Number(dados.estoque);

    try {
        const res = await fetch(API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(dados)
        });

        if (!res.ok) {
            const err = await res.json();
            alert(err.erro || 'Erro ao criar produto');
            return;
        }

        e.target.reset();
        carregarProdutos();
    } catch (err) {
        alert('Erro de conexão');
    }
});

async function carregarProdutos() {
    const lista = document.getElementById('lista-produtos');
    lista.innerHTML = '<p class="loading">Carregando...</p>';

    try {
        const categoria = document.getElementById('filtro-categoria').value;
        let url = API;
        if (categoria) url += `?categoria=${encodeURIComponent(categoria)}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Erro ao carregar');

        const { produtos } = await res.json();

        if (produtos.length === 0) {
            lista.innerHTML = '<p class="loading">Nenhum produto encontrado.</p>';
            return;
        }

        lista.innerHTML = produtos.map(p => `
            <div class="card-produto">
                <h3>${p.nome}</h3>
                <span class="preco">R$ ${p.preco.toFixed(2)}</span>
                <span class="categoria">${p.categoria}</span>
                ${p.descricao ? `<p class="descricao">${p.descricao}</p>` : ''}
                ${token ? `<button class="btn-excluir" onclick="deletar('${p._id}')">Excluir</button>` : ''}
            </div>
        `).join('');
    } catch (err) {
        lista.innerHTML = `<p class="erro">${err.message}</p>`;
    }
}

async function deletar(id) {
    if (!confirm('Tem certeza que quer excluir?')) return;

    try {
        await fetch(`${API}/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        carregarProdutos();
    } catch (err) {
        alert('Erro ao excluir');
    }
}
