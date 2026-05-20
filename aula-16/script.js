const input = document.querySelector('#inputPokemon');
const btnBuscar = document.querySelector('#btnBuscar');
const resultado = document.querySelector('#resultado');

async function buscarPokemon() {
    const valor = input.value.trim().toLowerCase();
    if (!valor) return;

    resultado.innerHTML = '<p class="carregando">Carregando...</p>';

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`);

        if (!res.ok) {
            throw new Error('Pokémon não encontrado');
        }

        const pokemon = await res.json();
        exibirPokemon(pokemon);
    } catch (erro) {
        resultado.innerHTML = `<p class="mensagem-erro">${erro.message}</p>`;
    }
}

function exibirPokemon(pokemon) {
    const tipos = pokemon.types.map((t) => {
        const nome = t.type.name;
        return `<span class="tipo tipo-${nome}">${nome}</span>`;
    }).join('');

    const stats = pokemon.stats.map((s) => {
        const valor = s.base_stat;
        const porcentagem = Math.min((valor / 200) * 100, 100);
        const cor = valor >= 100 ? '#78c850' : valor >= 60 ? '#f8d030' : '#e94560';

        return `
            <div class="stat-linha">
                <span class="stat-nome">${s.stat.name.replace('-', ' ')}</span>
                <div class="stat-barra">
                    <div class="stat-barra-preenchida" style="width: ${porcentagem}%; background: ${cor};"></div>
                </div>
                <span class="stat-valor">${valor}</span>
            </div>
        `;
    }).join('');

    resultado.innerHTML = `
        <div class="pokemon-card">
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <p class="numero">#${String(pokemon.id).padStart(3, '0')}</p>
            <div class="tipos">${tipos}</div>
            <div class="stats">${stats}</div>
        </div>
    `;
}

btnBuscar.addEventListener('click', buscarPokemon);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        buscarPokemon();
    }
});
