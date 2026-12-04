import { Link, useLocation } from 'react-router-dom';
import {
    FaHome,
    FaUserAlt,
    FaProjectDiagram,
    FaUsers,
    FaPlus,
} from 'react-icons/fa';

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const Footer = () => {
    const { user } = useContext(AuthContext);
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    const mobileTabClass = (active) =>
        `flex flex-col items-center transition-colors py-1 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821] ${
            active ? 'text-[#a3bd2b] font-bold' : 'text-zinc-400 hover:text-zinc-100'
        }`;

    return (
        <>
            {/* Barra de navegación inferior SOLO en móviles (< 768px) */}
            <nav
                aria-label="Navegación inferior móvil"
                className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800 px-2 py-2 flex items-center justify-around shadow-2xl"
            >
                <Link
                    to="/"
                    aria-current={isActive('/') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/'))}
                >
                    <FaHome size={18} />
                    <span className="text-[10px] mt-1">Feed</span>
                </Link>

                <Link
                    to="/projects"
                    aria-current={isActive('/projects') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/projects'))}
                >
                    <FaProjectDiagram size={18} />
                    <span className="text-[10px] mt-1">Proyectos</span>
                </Link>

                <Link
                    to={user ? '/crear' : '/login'}
                    aria-current={isActive('/crear') ? 'page' : undefined}
                    className="flex flex-col items-center text-zinc-300 hover:text-white transition-colors py-1 px-2 -mt-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821]"
                >
                    <div
                        className={`w-10 h-10 rounded-full text-white flex items-center justify-center shadow-lg transition-all ${
                            isActive('/crear')
                                ? 'bg-[#72851d] ring-2 ring-[#a3bd2b]'
                                : 'bg-[#829821] hover:bg-[#72851d]'
                        }`}
                    >
                        <FaPlus size={16} />
                    </div>
                    <span className="text-[10px] mt-1 font-semibold text-zinc-100">Crear</span>
                </Link>

                <Link
                    to="/community"
                    aria-current={isActive('/community') ? 'page' : undefined}
                    className={mobileTabClass(isActive('/community'))}
                >
                    <FaUsers size={18} />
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
                    <FaUserAlt size={18} />
                    <span className="text-[10px] mt-1">
                        {user ? 'Cuenta' : 'Entrar'}
                    </span>
                </Link>
            </nav>

            {/* Footer completo SOLO en escritorio y tablet (>= 768px) */}
            <footer className="hidden md:block bg-zinc-950 text-zinc-400 border-t border-zinc-800 mt-auto">
                <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <img
                            src="/franki-icono.png"
                            alt="Logo Frankenstein"
                            className="w-8 h-8 object-contain"
                        />
                        <div>
                            <span className="text-zinc-50 font-bold text-lg tracking-tight">
                                Frankenstein
                            </span>
                            <p className="text-xs text-zinc-400">
                                Crear · Conectar · Colaborar en proyectos tecnológicos
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 text-sm">
                        <Link
                            to="/"
                            className={`transition-colors ${
                                isActive('/') ? 'text-[#a3bd2b] font-semibold' : 'hover:text-zinc-50'
                            }`}
                        >
                            Explorar
                        </Link>
                        <Link
                            to="/projects"
                            className={`transition-colors ${
                                isActive('/projects')
                                    ? 'text-[#a3bd2b] font-semibold'
                                    : 'hover:text-zinc-50'
                            }`}
                        >
                            Proyectos
                        </Link>
                        <Link
                            to="/community"
                            className={`transition-colors ${
                                isActive('/community')
                                    ? 'text-[#a3bd2b] font-semibold'
                                    : 'hover:text-zinc-50'
                            }`}
                        >
                            Comunidad
                        </Link>
                        <Link
                            to="/questions"
                            className={`transition-colors ${
                                isActive('/questions')
                                    ? 'text-[#a3bd2b] font-semibold'
                                    : 'hover:text-zinc-50'
                            }`}
                        >
                            Preguntas
                        </Link>
                        {user ? (
                            <Link
                                to="/crear"
                                className="text-[#a3bd2b] hover:underline font-semibold"
                            >
                                + Crear Proyecto
                            </Link>
                        ) : (
                            <Link
                                to="/register"
                                className="text-[#a3bd2b] hover:underline font-semibold"
                            >
                                Registrarme
                            </Link>
                        )}
                    </div>

                    <div className="text-xs text-zinc-500 text-center sm:text-right">
                        <p>© {new Date().getFullYear()} Frankenstein. Todos los derechos reservados.</p>
                        <p className="mt-0.5">Diseñado para crear proyectos y equipos.</p>
                    </div>
                </div>
            </footer>
        </>
    );
};
