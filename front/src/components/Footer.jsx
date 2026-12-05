import { Link, useLocation } from 'react-router-dom';
import {
    FiFolder,
    FiHome,
    FiPlus,
    FiUser,
    FiUsers,
} from 'react-icons/fi';

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const Footer = () => {
    const { user } = useContext(AuthContext);
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    const mobileTabClass = (active) =>
        `flex flex-col items-center transition-colors py-1 px-2 min-w-[44px] min-h-[44px] justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${active
            ? 'text-[var(--brand-text)] font-bold'
            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
        }`;

    return (
        <>
            {/* Barra de navegación inferior SOLO en móviles (< 768px) */}
            <nav
                aria-label="Navegación inferior móvil"
                className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-2 py-1.5 flex items-center justify-around shadow-2xl transition-colors"
            >
                <Link
                    to="/"
                    aria-current={isActive('/') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/'))}
                >
                    <FiHome size={18} aria-hidden="true" className="shrink-0" />
                    <span className="text-[10px] mt-1">Feed</span>
                </Link>

                <Link
                    to="/projects"
                    aria-current={isActive('/projects') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/projects'))}
                >
                    <FiFolder size={18} aria-hidden="true" className="shrink-0" />
                    <span className="text-[10px] mt-1">Proyectos</span>
                </Link>

                <Link
                    to={user ? '/crear' : '/login'}
                    aria-current={isActive('/crear') ? 'page' : undefined}
                    className="flex flex-col items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1 px-2 -mt-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                    <div
                        className={`w-11 h-11 rounded-full bg-[var(--brand-solid)] hover:bg-[var(--brand-solid-hover)] text-[var(--brand-on-solid)] flex items-center justify-center shadow-lg transition-all ${isActive('/crear') ? 'ring-2 ring-[var(--focus-ring)]' : ''
                            }`}
                    >
                        <FiPlus size={18} aria-hidden="true" className="shrink-0" />
                    </div>
                    <span className="text-[10px] mt-1 font-semibold text-[var(--text-primary)]">
                        Crear
                    </span>
                </Link>

                <Link
                    to="/community"
                    aria-current={isActive('/community') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/community'))}
                >
                    <FiUsers size={18} aria-hidden="true" className="shrink-0" />
                    <span className="text-[10px] mt-1">Comunidad</span>
                </Link>

                <Link
                    to={user ? `/profile/${user.register_id}` : '/login'}
                    aria-current={
                        location.pathname.startsWith('/profile') || isActive('/login')
                            ? 'page'
                            : undefined
                    }
                    className={mobileTabClass(
                        location.pathname.startsWith('/profile') || isActive('/login')
                    )}
                >
                    <FiUser size={18} aria-hidden="true" className="shrink-0" />
                    <span className="text-[10px] mt-1">
                        {user ? 'Cuenta' : 'Entrar'}
                    </span>
                </Link>
            </nav>

            {/* Footer completo SOLO en escritorio y tablet (>= 768px) */}
            <footer className="hidden md:block bg-[var(--bg-surface)] text-[var(--text-secondary)] border-t border-[var(--border-subtle)] mt-auto transition-colors">
                <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <img
                            src="/franki-icono.png"
                            alt="Logo Frankenstein"
                            className="w-8 h-8 object-contain"
                        />
                        <div>
                            <span className="text-[var(--text-primary)] font-bold text-lg tracking-tight">
                                Frankenstein
                            </span>
                            <p className="text-xs text-[var(--text-muted)]">
                                Crear · Conectar · Colaborar en proyectos tecnológicos
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 text-sm">
                        <Link
                            to="/"
                            className={`transition-colors ${isActive('/')
                                ? 'text-[var(--brand-text)] font-semibold'
                                : 'hover:text-[var(--text-primary)]'
                                }`}
                        >
                            Explorar
                        </Link>
                        <Link
                            to="/projects"
                            className={`transition-colors ${isActive('/projects')
                                ? 'text-[var(--brand-text)] font-semibold'
                                : 'hover:text-[var(--text-primary)]'
                                }`}
                        >
                            Proyectos
                        </Link>
                        <Link
                            to="/community"
                            className={`transition-colors ${isActive('/community')
                                ? 'text-[var(--brand-text)] font-semibold'
                                : 'hover:text-[var(--text-primary)]'
                                }`}
                        >
                            Comunidad
                        </Link>
                        <Link
                            to="/questions"
                            className={`transition-colors ${isActive('/questions')
                                ? 'text-[var(--brand-text)] font-semibold'
                                : 'hover:text-[var(--text-primary)]'
                                }`}
                        >
                            Preguntas
                        </Link>
                        {user ? (
                            <Link
                                to="/crear"
                                className="text-[var(--brand-text)] hover:underline font-semibold"
                            >
                                + Crear Proyecto
                            </Link>
                        ) : (
                            <Link
                                to="/register"
                                className="text-[var(--brand-text)] hover:underline font-semibold"
                            >
                                Registrarme
                            </Link>
                        )}
                    </div>

                    <div className="text-xs text-[var(--text-muted)] text-center sm:text-right">
                        <p>© {new Date().getFullYear()} Frankenstein. Todos los derechos reservados.</p>
                        <p className="mt-0.5">Diseñado para crear proyectos y equipos.</p>
                    </div>
                </div>
            </footer>
        </>
    );
};
