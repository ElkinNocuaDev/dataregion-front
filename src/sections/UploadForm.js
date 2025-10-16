import React, { useState } from 'react';
import axios from 'axios';

export default function UploadForm({ token }){
  const [title,setTitle] = useState('');
  const [desc,setDesc] = useState('');
  const [file,setFile] = useState(null);

  const submit = async e => {
    e.preventDefault();
    if(!file) return alert('Selecciona PDF');
    const fd = new FormData();
    fd.append('pdf', file);
    fd.append('title', title);
    fd.append('description', desc);
    try {
      await axios.post('https://dataregion-back.onrender.com/api/documents/upload', fd, { headers: { Authorization: 'Bearer '+token, 'Content-Type':'multipart/form-data' }});
      alert('Subido con éxito');
      setTitle(''); setDesc(''); setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al subir');
    }
  };

  return (
    <div>
      <h3>Subir documento (Institución)</h3>
      <form className="form" onSubmit={submit}>
        <input className="input" placeholder="Título" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea className="input" placeholder="Descripción" value={desc} onChange={e=>setDesc(e.target.value)} />
        <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files[0])}/>
        <button className="btn" type="submit">Subir PDF</button>
      </form>
    </div>
  );
}
