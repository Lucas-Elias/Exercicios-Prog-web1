const mongoose = require('mongoose');

const alunoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'Nome é obrigatório'],
        trim: true,
        minlength: [3, 'Nome deve ter pelo menos 3 caracteres']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    idade: {
        type: Number,
        min: [16, 'Idade mínima é 16'],
        max: [100, 'Idade máxima é 100']
    },
    curso: {
        type: String,
        default: 'Programação Web'
    },
    notas: [Number],
    ativo: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Aluno', alunoSchema);
