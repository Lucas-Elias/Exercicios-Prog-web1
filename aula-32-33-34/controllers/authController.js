const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

exports.registrar = async (req, res, next) => {
    try {
        const usuario = await Usuario.create(req.body);
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        res.status(201).json({ token });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res) => {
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
};
