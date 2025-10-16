import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Documents({ token }) {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    axios
      .get('https://dataregion-back.onrender.com/api/documents', {
        headers: { Authorization: 'Bearer ' + token },
      })
      .then((r) => setDocs(r.data))
      .catch(() => {});
  }, [token]);

  const rate = async (id, score) => {
    try {
      await axios.post(
        `https://dataregion-back.onrender.com/api/documents/rate/${id}`,
        { score },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      alert('✅ Gracias por su valoración');
    } catch (err) {
      alert('❌ Error al valorar');
    }
  };

  // ✅ Nueva función de descarga segura
  const download = async (id, title) => {
    try {
      const res = await axios.get(
        `https://dataregion-back.onrender.com/api/documents/download/${id}`,
        {
          headers: { Authorization: 'Bearer ' + token },
          responseType: 'blob', // Importante: descarga binaria
        }
      );

      // Crear enlace temporal para descargar el archivo
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', title || `documento-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error al descargar:', err);
      alert('❌ No se pudo descargar el documento.');
    }
  };

  return (
    <div>
      <h3>Documentos</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {docs.map((d) => (
          <div key={d.id} className="doc-item">
            <div>
              <strong>{d.title}</strong>
              <div className="small">
                {d.originalname} — {d.User?.name || 'Institución'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                className="btn-ghost"
                onClick={() => download(d.id, d.originalname)}
              >
                Descargar
              </button>
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    className="btn-ghost"
                    onClick={() => rate(d.id, s)}
                  >
                    {s}★
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {!docs.length && <div className="small">No hay documentos aún</div>}
    </div>
  );
}
