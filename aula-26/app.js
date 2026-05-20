const fs = require('fs');
const http = require('http');
const { somar, multiplicar, saudacao, gerarSenha } = require('./utils');

console.log(saudacao('Diego'));
console.log('2 + 3 =', somar(2, 3));
console.log('4 x 5 =', multiplicar(4, 5));

const senhaGerada = gerarSenha(10);
console.log('Senha gerada:', senhaGerada);

const resultado = `Resultado das operações:
- Soma: 2 + 3 = ${somar(2, 3)}
- Multiplicação: 4 x 5 = ${multiplicar(4, 5)}
- Senha gerada: ${senhaGerada}
- Data: ${new Date().toLocaleString('pt-BR')}
`;

fs.writeFileSync('resultado.txt', resultado);
console.log('Arquivo resultado.txt criado com sucesso!');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
        <h1>${saudacao('Visitante')}</h1>
        <p>Soma de 10 + 20 = ${somar(10, 20)}</p>
        <p>Senha aleatória: ${gerarSenha(8)}</p>
    `);
});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
