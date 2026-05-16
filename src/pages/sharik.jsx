import { useState, useEffect } from "react";
import "./todo.css";

const sharik = () => {
    const [newTask, setNewTask] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const onSave = () => {
        if (newTask.trim() === "" || dueDate === "") return;
        setTasks([...tasks, {
            id: Date.now(),
            text: newTask.trim(),
            dueDate,
        }]);
        setNewTask("");
        setDueDate("");
    };

    const onDelete = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const onKeyDown = (e) => {
        if (e.key === "Enter") onSave();
    };

    const isOverdue = (date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(date + "T00:00:00") < today;
    };

    const formatDate = (dateStr) => {
        const [y, m, d] = dateStr.split("-");
        return `${d}/${m}/${y}`;
    };

    const sorted = [...tasks].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    return (
        <div className="todo-container">
            <div className="todo-header">
                <div className="todo-badge">✅ Todo List</div>
                <h1>Mis tareas</h1>
            </div>

        <div className="todo-form">
            <div className="todo-input-row">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="Escribe una nueva tarea..."
                />
            </div>
            <div className="todo-date-row">
                <label className="date-label">📅 Fecha límite</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="date-input"
                    min={new Date().toISOString().split("T")[0]}
                />
                <button onClick={onSave} disabled={!newTask.trim() || !dueDate}>
                + Guardar
            </button>
        </div>
    </div>

    {tasks.length > 0 && (
        <div className="todo-stats">
            <span className="todo-stat-pill">📋 {tasks.length} {tasks.length === 1 ? "tarea" : "tareas"}</span>
                {tasks.filter(t => isOverdue(t.dueDate)).length > 0 && (
                <span className="todo-stat-pill overdue-pill">
                🔴 {tasks.filter(t => isOverdue(t.dueDate)).length} vencida(s)
                </span>
            )}
        </div>
    )}

    {tasks.length === 0 ? (
        <div className="todo-empty">
            <div className="todo-empty-icon">📭</div>
            <p>No hay tareas todavía.<br />Agrega una con su fecha límite.</p>
        </div>
    ) : (
        <ul className="task-list">
            {sorted.map((task) => {
                const overdue = isOverdue(task.dueDate);
                return (
                <li key={task.id} className={`task-item ${overdue ? "task-overdue" : ""}`}>
                    <span className={`task-bullet ${overdue ? "bullet-red" : ""}`} />
                    <div className="task-body">
                        <span className="task-text">{task.text}</span>
                        <span className={`task-date ${overdue ? "date-red" : ""}`}>
                        {overdue ? "⚠️ Vencida · " : "📅 "}{formatDate(task.dueDate)}
                        </span>
                    </div>
                    <button
                        className="delete-btn"
                        onClick={() => onDelete(task.id)}
                        title="Eliminar tarea"
                    >
                        ✕
                    </button>
                </li>
                );
            })}
        </ul>
        )}
    </div>
    );
};

export default sharik;