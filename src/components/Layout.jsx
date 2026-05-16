import React from 'react'
import { NavLink, Outlet } from "react-router";
import { childrenRouterList } from './routes';

const navIcons = {
    "": "🏠",
    "login": "⚡",
    "Sharik": "✅"
};

const Layout = () => {
    return (
            <div className="layout">
                <aside className="sidebar">
                    <div style={{
                        padding: "1.5rem 1.5rem 1.2rem",
                        borderBottom: "1px solid var(--border)",
                        fontFamily: "var(--heading)",
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: "var(--text-h)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem"
                    }}>
                        <span style={{ fontSize: "1.2rem" }}>📋</span>
                        <span>Sharik<span style={{ color: "var(--accent)" }}>App</span></span>
                    </div>
                    <ul>
                        {childrenRouterList.map((route) => (
                            <li key={route.path ?? "home"}>
                                <NavLink
                                    to={route.path ?? "/"}
                                    end={!route.path}
                                    style={({ isActive }) => ({
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.6rem",
                                        padding: "0.6rem 0.85rem",
                                        borderRadius: "8px",
                                        fontSize: "0.88rem",
                                        fontWeight: 500,
                                        color: isActive ? "var(--accent)" : "var(--text)",
                                        background: isActive ? "var(--accent-bg)" : "transparent",
                                        transition: "all 0.15s",
                                        textDecoration: "none"
                                    })}
                                >
                                    <span>{navIcons[route.path ?? ""]}</span>
                                    {route.text}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
            </aside>
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;