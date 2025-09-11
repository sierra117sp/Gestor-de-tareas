import React, { useEffect, useState } from 'react';
import './App.css';
import NavBar from './NavBar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaCheck, FaTrash } from 'react-icons/fa';

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [filtro, setFiltro] = useState('todas');

  useEffect(() => {
    fetch('http://localhost:3001/tareas')
      .then(res => res.json())
      .then(data => setTareas(data));
  }, []);

  const agregarTarea = async () => {
    if (!titulo) {
      toast.error('El título es obligatorio');
      return;
    }
    const res = await fetch('http://localhost:3001/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo }),
    });
    const nuevaTarea = await res.json();
    setTareas([...tareas, nuevaTarea]);
    setTitulo('');
    toast.success('Tarea agregada');
  };

  const eliminarTarea = async (id) => {
    await fetch(`http://localhost:3001/tareas/${id}`, { method: 'DELETE' });
    setTareas(tareas.filter(t => t.id !== id));
    toast.info('Tarea eliminada');
  };

  const completarTarea = async (id, completada) => {
    const res = await fetch(`http://localhost:3001/tareas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completada: !completada }),
    });
    const tareaActualizada = await res.json();
    setTareas(tareas.map(t => t.id === id ? tareaActualizada : t));
    toast.success(completada ? 'Tarea marcada como pendiente' : 'Tarea completada');
  };

  const tareasFiltradas = tareas.filter(t => {
    if (filtro === 'completadas') return t.completada;
    if (filtro === 'pendientes') return !t.completada;
    return true;
  });

  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;

  return (
    <React.Fragment>
      <NavBar />
      <div className="App">
        <h1>Gestor de Tareas</h1>
        <div style={{ marginBottom: '16px' }}>
          <button onClick={() => setFiltro('todas')} style={{ marginRight: '8px', background: filtro === 'todas' ? '#1565c0' : '#1976d2' }}>Todas</button>
          <button onClick={() => setFiltro('completadas')} style={{ marginRight: '8px', background: filtro === 'completadas' ? '#1565c0' : '#1976d2' }}>Completadas</button>
          <button onClick={() => setFiltro('pendientes')} style={{ background: filtro === 'pendientes' ? '#1565c0' : '#1976d2' }}>Pendientes</button>
        </div>
        <div style={{ marginBottom: '16px' }}>
          <strong>Total tareas:</strong> {total} | <strong>Completadas:</strong> {completadas}
        </div>
        <input
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button onClick={agregarTarea}>Agregar</button>
        <ul>
          {tareasFiltradas.map(t => (
            <li key={t.id} style={{ textDecoration: t.completada ? 'line-through' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>{t.titulo}</span>
              <div>
                <button onClick={() => completarTarea(t.id, t.completada)} style={{ marginRight: '8px' }} title={t.completada ? 'Desmarcar' : 'Completar'}>
                  <FaCheck />
                </button>
                <button onClick={() => eliminarTarea(t.id)} title="Eliminar">
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <ToastContainer position="top-right" autoClose={2000} />
        <div id="acerca" style={{ marginTop: '32px', background: '#f9f9f9', padding: '16px', borderRadius: '8px' }}>
          <h3>Acerca de</h3>
          <p>
            Esta aplicación fue creada por Jose Emmanuel Alvarado. Puedes agregar, completar y eliminar tareas fácilmente.
            <br />
            ¡Ideal para tu portafolio de GitHub!
          </p>
        </div>
        <div id="contacto" style={{ marginTop: '24px', background: '#e3f2fd', padding: '12px', borderRadius: '8px' }}>
          <h3>Contacto</h3>
          <p>
            <a href="https://github.com/aioriadeleo" target="_blank" rel="noopener noreferrer">GitHub</a> | 
            <a href="mailto:tuemail@ejemplo.com" style={{ marginLeft: '8px' }}>Email</a>
          </p>
        </div>
      </div>
    </React.Fragment>
  );
}

export default App;