import React, { useState } from 'react'

const steps = [
  {
    step: "01",
    title: "Instalar dependencias",
    code: "npm install react-router",
    desc: "Agrega React Router al proyecto con npm."
  },
  {
    step: "02",
    title: "Crear el router",
    code: `import { createBrowserRouter } from "react-router";\n\nconst router = createBrowserRouter([\n  { path: "/", Component: Home },\n  { path: "/tareas", Component: Tareas },\n]);`,
    desc: "Define las rutas de tu aplicación con createBrowserRouter."
  },
  {
    step: "03",
    title: "Proveer el router",
    code: `import { RouterProvider } from "react-router/dom";\n\nfunction App() {\n  return <RouterProvider router={router} />;\n}`,
    desc: "Envuelve tu app con RouterProvider para activar la navegación."
  },
  {
    step: "04",
    title: "Navegar entre rutas",
    code: `import { Link, NavLink } from "react-router";\n\n<Link to="/tareas">Ver tareas</Link>\n<NavLink to="/" end>Inicio</NavLink>`,
    desc: "Usa Link para navegar y NavLink para resaltar la ruta activa."
  },
];

const Ejemplo = () => {
  const [copied, setCopied] = useState(null);

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopied(idx);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div style={{ maxWidth: 680 }}>
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          background: "rgba(67, 6, 249, 0.1)",
          border: "1px solid rgba(7, 96, 26, 0.25)",
          borderRadius: "999px",
          padding: "0.3rem 0.9rem",
          fontSize: "0.78rem",
          color: "var(--accent-2)",
          fontWeight: 600,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: "1rem"
        }}>
          ⚡ Guía rápida
        </div>
        <h1 style={{ marginBottom: "0.8rem" }}>
          React Router<br />
          <span style={{ color: "var(--accent-2)" }}>en 4 pasos</span>
        </h1>
        <p style={{ color: "var(--text)", lineHeight: 1.7, maxWidth: 500 }}>
          Aprende a configurar React Router v7 en tu proyecto. Sigue cada paso y tendrás navegación funcionando en minutos.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "14px",
            overflow: "hidden",
            transition: "border-color 0.2s"
          }}
            onMouseOver={e => e.currentTarget.style.borderColor = "rgba(167,139,250,0.35)"}
            onMouseOut={e => e.currentTarget.style.borderColor = "var(--border)"}
          >
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "1rem 1.3rem",
              borderBottom: "1px solid var(--border)"
            }}>
              <span style={{
                fontFamily: "var(--heading)",
                fontWeight: 800,
                fontSize: "0.8rem",
                color: "var(--accent-2)",
                letterSpacing: "0.05em",
                minWidth: 24
              }}>
                {s.step}
              </span>
              <h3 style={{ color: "var(--text-h)", fontSize: "0.95rem", fontWeight: 600 }}>{s.title}</h3>
            </div>

            <div style={{ position: "relative" }}>
              <pre style={{
                margin: 0,
                padding: "1rem 1.3rem",
                fontFamily: "var(--mono)",
                fontSize: "0.82rem",
                lineHeight: 1.7,
                color: "#c9d1d9",
                background: "rgba(0,0,0,0.25)",
                overflowX: "auto",
                borderBottom: "1px solid var(--border)"
              }}>
                <code>{s.code}</code>
              </pre>
              <button
                onClick={() => handleCopy(s.code, i)}
                style={{
                  position: "absolute",
                  top: "0.6rem",
                  right: "0.7rem",
                  background: copied === i ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.07)",
                  border: "1px solid",
                  borderColor: copied === i ? "rgba(52,211,153,0.4)" : "rgba(255,255,255,0.1)",
                  color: copied === i ? "#34d399" : "var(--text)",
                  borderRadius: "6px",
                  padding: "0.2rem 0.6rem",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                  fontFamily: "var(--sans)",
                  transition: "all 0.2s"
                }}
              >
                {copied === i ? "✓ Copiado" : "Copiar"}
              </button>
            </div>

            <div style={{ padding: "0.8rem 1.3rem" }}>
              <p style={{ fontSize: "0.85rem", color: "var(--text)", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: "2rem",
        padding: "1rem 1.3rem",
        background: "rgba(108,143,255,0.06)",
        border: "1px solid rgba(108,143,255,0.2)",
        borderRadius: "12px",
        display: "flex",
        gap: "0.8rem",
        alignItems: "flex-start"
      }}>
        <span style={{ fontSize: "1.1rem", marginTop: "0.05rem" }}>💡</span>
        <p style={{ fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.65 }}>
          <strong style={{ color: "var(--accent)", fontWeight: 600 }}>Tip:</strong> Usa{" "}
          <code style={{ background: "rgba(255,255,255,0.07)", padding: "0.1rem 0.4rem", borderRadius: "4px", fontFamily: "var(--mono)", fontSize: "0.8rem" }}>NavLink</code>{" "}
          en lugar de{" "}
          <code style={{ background: "rgba(255,255,255,0.07)", padding: "0.1rem 0.4rem", borderRadius: "4px", fontFamily: "var(--mono)", fontSize: "0.8rem" }}>Link</code>{" "}
          en la barra de navegación: aplica automáticamente la clase <code style={{ background: "rgba(255,255,255,0.07)", padding: "0.1rem 0.4rem", borderRadius: "4px", fontFamily: "var(--mono)", fontSize: "0.8rem" }}>active</code> a la ruta actual.
        </p>
      </div>
    </div>
  );
};

export default Ejemplo;