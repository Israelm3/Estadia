const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/users.routes');
const documentosRoutes = require('./routes/documentos.routes');
const metricasRoutes = require('./routes/metricas.routes');
const reportesRoutes = require('./routes/reportes.routes');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/documentos', documentosRoutes);
app.use('/api/metricas', metricasRoutes);
app.use('/api/reportes', reportesRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.listen(3000, () => {
    console.log('Servidor activo en http://localhost:3000');
});
