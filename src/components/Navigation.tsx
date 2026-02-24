'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';

export function Navigation() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    useEffect(() => {
        const closeMenu = () => setMenuOpen(false);
        if (menuOpen) {
            document.addEventListener('click', closeMenu);
        }
        return () => document.removeEventListener('click', closeMenu);
    }, [menuOpen]);


    return (
        <nav role="navigation">
            <div className="nav-inner">
                <a href="#" className="logo" aria-label="Antigravity">
                    <img src="/logo.png" alt="Antigravity" className="logo-img" />
                </a>

                <div className="nav-right">
                    <ul className="nav-primary" aria-label="Primary Navigation">
                        <li><a href="#product">Product</a></li>
                        <li><a href="#use-cases">Use Cases</a></li>
                    </ul>

                    <a href="#get-started" className="nav-cta">
                        Get Started
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>

                    <button
                        className="icon-btn"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        title="Toggle theme"
                    >
                        <span className="theme-icon-sun" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m0-11.314L7.05 7.05m9.9 9.9 1.414 1.414" />
                            </svg>
                        </span>
                        <span className="theme-icon-moon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.8A8.5 8.5 0 0 1 11.2 3a6.8 6.8 0 1 0 9.8 9.8z" />
                            </svg>
                        </span>
                    </button>

                    <button
                        className="icon-btn"
                        onClick={(e) => { e.stopPropagation(); toggleMenu(); }}
                        aria-label="Menu"
                        title="Menu"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            {menuOpen ? (
                                <path d="M6 6l12 12M18 6l-12 12" />
                            ) : (
                                <path d="M4 7h16M4 12h16M4 17h16" />
                            )}
                        </svg>
                    </button>

                    <div
                        className={`menu-panel${menuOpen ? ' open' : ''}`}
                        aria-hidden={!menuOpen}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <a className="menu-item" href="#about">About</a>
                        <a className="menu-item" href="#pricing">Pricing</a>
                        <a className="menu-item" href="#contact">Contact</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
