import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './index.css';

function App(){
  return (
    <BrowserRouter>
      <div className="container">
        <header className="header">
          <img src="/logo-dataregion.png" className="logo" alt="DataRegion"/>
          <nav className="nav">
            <Link to="/">Inicio</Link>
            <Link to="/register" className="btn-ghost">Registro</Link>
            <Link to="/login" className="btn">Entrar</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Landing/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

function Protected({ children }){
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default App;
