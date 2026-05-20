function somar(a, b) {
    return a + b;
}

function multiplicar(a, b) {
    return a * b;
}

function saudacao(nome) {
    const hora = new Date().getHours();
    if (hora < 12) return `Bom dia, ${nome}!`;
    if (hora < 18) return `Boa tarde, ${nome}!`;
    return `Boa noite, ${nome}!`;
}

function gerarSenha(tamanho) {
    const caracteres = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let senha = '';
    for (let i = 0; i < tamanho; i++) {
        senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return senha;
}

module.exports = { somar, multiplicar, saudacao, gerarSenha };
