import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Documents from '../sections/Documents';
import UploadForm from '../sections/UploadForm';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');
  const [view, setView] = useState('home');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">DataRegion</h2>
        <ul>
          {user.role === 'admin' && (
            <>
              <li onClick={() => setView('list')}>📋 Listado de usuarios</li>
              <li onClick={() => setView('create')}>🏫 Crear institución</li>
            </>
          )}
          {user.role === 'institution' && (
            <li onClick={() => setView('upload')}>📂 Subir documentos</li>
          )}
          {user.role === 'user' && (
            <li onClick={() => setView('documents')}>📄 Mis documentos</li>
          )}
          <li onClick={() => setView('top')}>⭐ Top 3 documentos</li>
          <li onClick={handleLogout} className="logout">🚪 Cerrar sesión</li>
        </ul>
      </aside>

      {/* Contenido principal */}
      <main className="main-content">
        <header>
          <h2>
            Dashboard — {user.name} ({user.role})
          </h2>
        </header>

        <section>
          {view === 'home' && <p>Selecciona una opción del menú lateral.</p>}
          {user.role === 'admin' && view === 'create' && <CreateInstitutionForm token={token} />}
          {user.role === 'admin' && view === 'list' && <InstitutionList token={token} />}
          {user.role === 'institution' && view === 'upload' && <UploadForm token={token} />}
          {user.role === 'user' && view === 'documents' && <Documents token={token} />}
          {view === 'top' && <Top3 token={token} />}
        </section>
      </main>
    </div>
  );
}

// === Componente: Top 3 ===
function Top3({ token }) {
  const [top, setTop] = useState([]);

  useEffect(() => {
    if (!token) return;
    axios
      .get('https://dataregion-back.onrender.com/api/documents/top3', {
        headers: { Authorization: 'Bearer ' + token },
      })
      .then((r) => setTop(r.data))
      .catch(() => {});
  }, [token]);

  if (!top.length) return <div className="small">No hay datos aún</div>;

  return (
    <div>
      <h3>⭐ Top 3 documentos</h3>
      {top.map((t, i) => (
        <div key={t.id} className="top3-item">
          {i + 1}. {t.title} — {Number(t.avg).toFixed(2)} ⭐ ({t.count})
        </div>
      ))}
    </div>
  );
}

// === Componente: Crear institución ===
function CreateInstitutionForm({ token }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await axios.post(
        'https://dataregion-back.onrender.com/api/admin/create-institution',
        { name, email, password },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setMsg('✅ Institución creada correctamente');
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setMsg('❌ Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="institution-form">
      <h3>Crear nueva institución</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre de la institución"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn">Crear</button>
      </form>
      {msg && <p className="small">{msg}</p>}
    </div>
  );
}

// === Componente: Listado de instituciones ===
function InstitutionList({ token }) {
  const [institutions, setInstitutions] = useState([]);

  useEffect(() => {
    axios
      .get('https://dataregion-back.onrender.com/api/users', {
        headers: { Authorization: 'Bearer ' + token },
      })
      .then((r) => {
        // Filtra solo las instituciones
        const filtered = r.data.filter((u) => u.role === 'institution');
        setInstitutions(filtered);
      })
      .catch((err) => {
        console.error('Error cargando instituciones:', err);
      });
  }, [token]);

  return (
    <div className="institution-list">
      <h3>Listado de instituciones</h3>
      {!institutions.length ? (
        <p>No hay instituciones registradas.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Fecha de creación</th>
            </tr>
          </thead>
          <tbody>
            {institutions.map((inst) => (
              <tr key={inst.id}>
                <td>{inst.id}</td>
                <td>{inst.name}</td>
                <td>{inst.email}</td>
                <td>{new Date(inst.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

