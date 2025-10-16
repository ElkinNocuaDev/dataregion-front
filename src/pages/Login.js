import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({email:'',password:''});
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('https://dataregion-back.onrender.com/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit} className="form">
        <input className="input" placeholder="Correo" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input className="input" type="password" placeholder="Contraseña" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <button className="btn" type="submit">Entrar</button>
      </form>
    </div>
  );
}
