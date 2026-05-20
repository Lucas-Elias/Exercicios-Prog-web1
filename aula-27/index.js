const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

function logger(req, res, next) {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
}

app.use(logger);

app.use('/tarefas', require('./routes/tarefaRoutes'));

app.listen(PORT, () => {
    console.log(`Servidor em http://localhost:${PORT}`);
});
