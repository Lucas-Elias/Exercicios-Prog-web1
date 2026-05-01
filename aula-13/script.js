const alunos = [
    { nome: "João", nota1: 8, nota2: 7 },
    { nome: "Ana", nota1: 5, nota2: 4 },
    { nome: "Carlos", nota1: 9, nota2: 10 },
    { nome: "Bia", nota1: 6, nota2: 6 },
    { nome: "Pedro", nota1: 4, nota2: 5 }
];

const calcularMedia = (n1, n2) => (n1 + n2) / 2;

const alunosComMedia = alunos.map(aluno => ({
    ...aluno,
    media: calcularMedia(aluno.nota1, aluno.nota2)
}));

const aprovados = alunosComMedia.filter(aluno => aluno.media >= 6);
const reprovados = alunosComMedia.filter(aluno => aluno.media < 6);

const somaMedias = alunosComMedia.reduce((acc, aluno) => acc + aluno.media, 0);
const mediaGeral = somaMedias / alunosComMedia.length;

console.log("Lista completa com médias:", alunosComMedia);
console.log("Alunos Aprovados:", aprovados);
console.log("Alunos Reprovados:", reprovados);
console.log(`Média Geral da Turma: ${mediaGeral.toFixed(2)}`);
