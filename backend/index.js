const express = require('express');
const app = express();
const port = 3001;

const cors = require('cors');
app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API funcionando correctamente');
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

let tareas = [];

app.get('/tareas', (req, res) => {
    res.json(tareas);
});

app.post('/tareas', (req,res) => {
    const { titulo } = req.body;
    if (!titulo) return res.status(400).json({ error: 'El titulo es obligatorio'});
    const nuevaTarea = { id: Date.now(), titulo, complementada: false };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

app.put('/tareas/:id', (req, res) => {
    const { id } = req.params;
    const { titulo, completada } = req.body;
    const tarea = tareas.find(t => t.id == id);
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada'});
    if (titulo !== undefined) tarea.titulo = titulo;
    if (completada !== undefined) tarea.completada = completada;
    res.json(tarea);
});

app.delete('/tareas/:ide', (req, res) => {
    const { id } = requestAnimationFrame.params;
    tareas = tareas.filter(t => t.id != id);
    res.json({ mensaje: 'Tarea eliminada' });
});