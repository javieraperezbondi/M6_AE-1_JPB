const express = require('express');

const app = express();

const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send('API de Javi');
});

// Ruta adicional
app.get('/ejemplo', (req, res) => {
    res.send('Ruta');
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});