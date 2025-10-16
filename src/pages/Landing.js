import React from 'react';
import DemoCharts from '../widgets/DemoCharts';

export default function Landing() {
  return (
    <div className="landing-page">
      <section className="card" style={{ marginBottom: 16 }}>
        <h1 className="h1">DataRegion</h1>
        <p className="subtitle">
          Conectando datos, transformando territorios — Barrancabermeja y la región.
        </p>
      </section>

      <div className="grid">
        <div className="card">
          <h3>Gráficas demo</h3>
          <DemoCharts />
        </div>

        <aside className="card">
          <h4>Top 3 documentos</h4>
          <div id="top3-placeholder" className="small">
            Inicia sesión para ver el top 3 real. Aquí mostramos demo.
          </div>
          <div style={{ marginTop: 8 }}>
            <div className="top3-item">1. Informe socioeconómico — 4.8</div>
            <div className="top3-item">2. Estudio agro — 4.6</div>
            <div className="top3-item">3. Informe industrial — 4.2</div>
          </div>
        </aside>
      </div>

      {/* ✅ Footer agregado */}
      <footer
        style={{
          marginTop: 40,
          padding: '16px 0',
          textAlign: 'center',
          fontSize: 14,
          color: '#666',
          borderTop: '1px solid #ddd',
        }}
      >
        © {new Date().getFullYear()} DataRegion — Desarrollado por{' '}
        <a
          href="https://kadistu.com.co"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#0077cc',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Kadistu Agencia Creativa
        </a>
      </footer>
    </div>
  );
}
