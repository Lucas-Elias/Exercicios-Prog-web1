const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

exports.registrar = async (req, res) => {
    try {
        const usuario = await Usuario.create(req.body);
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        res.status(201).json({ token });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ erro: 'Email já cadastrado' });
        }
        res.status(400).json({ erro: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const usuario = await Usuario.findOne({ email });

        if (!usuario || !(await usuario.compararSenha(senha))) {
            return res.status(401).json({ erro: 'Credenciais inválidas' });
        }

        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        res.json({ token });
    } catch (err) {
        res.status(500).json({ erro: 'Erro no servidor' });
    }
};

exports.perfil = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.userId).select('-senha');
        if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });
        res.json(usuario);
    } catch (err) {
        res.status(500).json({ erro: 'Erro no servidor' });
    }
};
