import { useEffect, useState } from "react";

const sections = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

function load(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        /* storage blocked: the choice just won't be remembered */
    }
}

export default function Header() {
    const [theme, setTheme] = useState(() => load("theme", "dark"));
    const [open, setOpen] = useState(false);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        save("theme", theme);
    }, [theme]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <header className="header">
            <a href="#home" className="logo" onClick={() => setOpen(false)}>VS</a>

            <div className="header-actions">
                <button
                    type="button"
                    className="theme-btn"
                    aria-label="Switch colour theme"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                />
                <button
                    type="button"
                    className={open ? "menu-btn open" : "menu-btn"}
                    aria-label="Menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    <span />
                    <span />
                </button>
            </div>

            {open && (
                <nav className="menu">
                    {sections.map((name) => (
                        <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}>
                            {name}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
