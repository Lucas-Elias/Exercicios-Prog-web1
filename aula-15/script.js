const form = document.querySelector('#formTarefa');
const inputTarefa = document.querySelector('#novaTarefa');
const lista = document.querySelector('#listaTarefas');
const inputBusca = document.querySelector('#busca');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const texto = inputTarefa.value.trim();
    if (!texto) return;

    const li = document.createElement('li');
    li.innerHTML = `<span>${texto}</span><button class="btn-remover">✕</button>`;
    lista.appendChild(li);

    inputTarefa.value = '';
    inputTarefa.focus();
});

lista.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-remover')) {
        e.target.parentElement.remove();
        return;
    }

    const li = e.target.closest('li');
    if (li) {
        li.classList.toggle('feita');
    }
});

inputBusca.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const itens = lista.querySelectorAll('li');

    itens.forEach((item) => {
        const textoItem = item.querySelector('span').textContent.toLowerCase();
        if (textoItem.includes(termo)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});
