import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'

const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [current, setCurrent] = useState(new Date());

  useEffect(() => {
    const load = () => {
      const saved = localStorage.getItem("tasks");
      setTasks(saved ? JSON.parse(saved) : []);
    };
    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = current.getFullYear();
  const month = current.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const tasksByDate = {};
  tasks.forEach(t => {
    if (!tasksByDate[t.dueDate]) tasksByDate[t.dueDate] = [];
    tasksByDate[t.dueDate].push(t);
  });

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1));

  const pad = (n) => String(n).padStart(2, "0");

  const isOverdue = (date) => new Date(date + "T00:00:00") < today;

  return (
    <div style={{ maxWidth: 700 }}>
      {/* Hero */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.4rem",
          background: "var(--accent-bg)", border: "1px solid rgba(108,143,255,0.2)",
          borderRadius: "999px", padding: "0.3rem 0.9rem", fontSize: "0.78rem",
          color: "var(--accent)", fontWeight: 600, letterSpacing: "0.05em",
          textTransform: "uppercase", marginBottom: "1rem"
        }}>
          ⚡ Proyecto de clase · Buenas Practicas de Desarrollo de Software
        </div>
        <h1 style={{ marginBottom: "0.8rem" }}>
          Tu mejor lista de tareas,<br />
          <span style={{ color: "var(--accent)" }}>simple y súper rápida.</span>
        </h1>
        <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "var(--text)", maxWidth: 480, marginBottom: "1.5rem" }}>
          Agrega tareas con fecha límite y síguelas desde el calendario.
        </p>
        <Link to="/sharik" style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "var(--accent)", color: "#fff", padding: "0.65rem 1.3rem",
          borderRadius: "10px", fontWeight: 600, fontSize: "0.92rem", transition: "opacity 0.2s"
        }}
          onMouseOver={e => e.currentTarget.style.opacity = "0.85"}
          onMouseOut={e => e.currentTarget.style.opacity = "1"}
        >
          + Nueva tarea
        </Link>
      </div>

      <div style={{ borderTop: "1px solid var(--border)", marginBottom: "2rem" }} />

      

      {/* Calendario */}
      <div style={{
        background: "var(--bg-card)", border: "1px solid var(--border)",
        borderRadius: "14px", overflow: "hidden", marginBottom: "2rem"
      }}>
        {/* Header mes */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1rem 1.3rem", borderBottom: "1px solid var(--border)"
        }}>
          <button onClick={prevMonth} style={{
            background: "transparent", border: "1px solid var(--border)",
            color: "var(--text)", borderRadius: "8px", padding: "0.3rem 0.7rem",
            cursor: "pointer", fontSize: "1rem", transition: "all 0.15s"
          }}
            onMouseOver={e => { e.currentTarget.style.background = "var(--bg)"; e.currentTarget.style.color = "var(--text-h)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text)"; }}
          >‹</button>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-h)", fontFamily: "var(--heading)" }}>
            {MONTHS[month]} {year}
          </h2>
          <button onClick={nextMonth} style={{
            background: "transparent", border: "1px solid var(--border)",
            color: "var(--text)", borderRadius: "8px", padding: "0.3rem 0.7rem",
            cursor: "pointer", fontSize: "1rem", transition: "all 0.15s"
          }}
            onMouseOver={e => { e.currentTarget.style.background = "var(--bg)"; e.currentTarget.style.color = "var(--text-h)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text)"; }}
          >›</button>
        </div>

        {/* Días de semana */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(7, 1fr)",
          padding: "0.6rem 0.8rem 0.3rem",
        }}>
          {DAYS.map(d => (
            <div key={d} style={{
              textAlign: "center", fontSize: "0.72rem", fontWeight: 600,
              color: "var(--text-muted)", letterSpacing: "0.04em", textTransform: "uppercase"
            }}>{d}</div>
          ))}
        </div>

        {/* Días del mes */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(7, 1fr)",
          gap: "2px", padding: "0.3rem 0.8rem 0.8rem"
        }}>
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={"e" + i} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = `${year}-${pad(month + 1)}-${pad(day)}`;
            const dayTasks = tasksByDate[dateStr] || [];
            const isToday = dateStr === today.toISOString().split("T")[0];
            const hasOverdue = dayTasks.some(t => isOverdue(t.dueDate));
            const hasTasks = dayTasks.length > 0;

            return (
              <div key={day} style={{
                position: "relative",
                textAlign: "center",
                padding: "0.45rem 0.2rem 0.5rem",
                borderRadius: "8px",
                background: isToday ? "var(--accent-bg)" : "transparent",
                border: isToday ? "1px solid rgba(108,143,255,0.3)" : "1px solid transparent",
                cursor: hasTasks ? "default" : "default",
                transition: "background 0.15s"
              }}>
                <span style={{
                  fontSize: "0.82rem",
                  fontWeight: isToday ? 700 : 400,
                  color: isToday ? "var(--accent)" : "var(--text-h)"
                }}>
                  {day}
                </span>

                {/* Puntos de tareas */}
                {hasTasks && (
                  <div style={{
                    display: "flex", justifyContent: "center",
                    gap: "2px", marginTop: "3px", flexWrap: "wrap"
                  }}>
                    {dayTasks.slice(0, 3).map((t, idx) => (
                      <span key={idx} title={t.text} style={{
                        width: 5, height: 5,
                        borderRadius: "50%",
                        background: hasOverdue ? "#f87171" : "var(--accent)",
                        display: "inline-block",
                        flexShrink: 0
                      }} />
                    ))}
                    {dayTasks.length > 3 && (
                      <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", lineHeight: "6px" }}>+</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Leyenda */}
        <div style={{
          padding: "0.6rem 1.3rem", borderTop: "1px solid var(--border)",
          display: "flex", gap: "1.2rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Tarea pendiente</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#f87171", display: "inline-block" }} />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Vencida</span>
          </div>
        </div>
      </div>

      {/* Lista próximas tareas */}
      {tasks.length > 0 && (
        <>
          <h2 style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Próximas tareas
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[...tasks]
              .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
              .slice(0, 5)
              .map(t => {
                const overdue = isOverdue(t.dueDate);
                const [y, m, d] = t.dueDate.split("-");
                return (
                  <div key={t.id} style={{
                    display: "flex", alignItems: "center", gap: "0.75rem",
                    padding: "0.65rem 1rem",
                    background: overdue ? "rgba(248,113,113,0.04)" : "var(--bg-card)",
                    border: `1px solid ${overdue ? "rgba(248,113,113,0.2)" : "var(--border)"}`,
                    borderRadius: "10px"
                  }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                      background: overdue ? "#f87171" : "var(--accent)"
                    }} />
                    <span style={{ flex: 1, fontSize: "0.88rem", color: "var(--text-h)" }}>{t.text}</span>
                    <span style={{ fontSize: "0.78rem", color: overdue ? "#f87171" : "var(--text-muted)", whiteSpace: "nowrap" }}>
                      {overdue ? "⚠️ " : "📅 "}{d}/{m}/{y}
                    </span>
                  </div>
                );
              })}
          </div>
        </>
      )}

      {tasks.length === 0 && (
        <div style={{
          textAlign: "center", padding: "2rem",
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: "12px", color: "var(--text-muted)"
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem", opacity: 0.5 }}>📭</div>
          <p style={{ fontSize: "0.88rem" }}>No hay tareas aún. <Link to="/sharik">Agrega una</Link></p>
        </div>
      )}
    </div>
    
    
  );
};


export default Home;