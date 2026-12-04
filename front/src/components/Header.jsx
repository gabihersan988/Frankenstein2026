import { Link, useLocation } from 'react-router-dom';
import { Auth } from './Auth';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import HeaderMobile from './HeaderMobile';
import { SearchBar } from './UI/SearchBar';
import { NotificationBell } from './Notifications/NotificationBell';

export const Header = () => {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navLinkClass = (active) =>
        `transition-colors py-1.5 px-2 rounded-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821] ${
            active
                ? 'text-[#a3bd2b] font-bold bg-[#829821]/10'
                : 'text-zinc-300 hover:text-zinc-50 hover:bg-zinc-900'
        }`;

    return (
        <header className="bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 px-3 sm:px-5 lg:px-8 py-3 top-0 flex items-center justify-between gap-2 lg:gap-4 shadow-sm sticky z-50">
            {/* Logo */}
            <div className="flex items-center shrink-0">
                <Link
                    to="/"
                    aria-label="Ir al inicio de Frankenstein"
                    className="flex items-center gap-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821]"
                >
                    <img
                        src="/frankenstein.png"
                        className="h-7 lg:h-9 object-contain transition-transform group-hover:scale-105"
                        alt="Frankenstein Logo"
                    />
                </Link>
            </div>

            {/* Navegación Desktop y Tablet (a partir de md) */}
            <nav
                aria-label="Navegación principal"
                className="hidden md:flex md:items-center md:gap-1 lg:gap-2 xl:gap-3 text-xs lg:text-sm font-medium min-w-0"
            >
                <Link
                    to="/"
                    aria-current={isActive('/') ? 'page' : undefined}
                    className={navLinkClass(isActive('/'))}
                >
                    Explorar
                </Link>

                <Link
                    to="/projects"
                    aria-current={isActive('/projects') ? 'page' : undefined}
                    className={navLinkClass(isActive('/projects'))}
                >
                    Proyectos
                </Link>

                <Link
                    to="/community"
                    aria-current={isActive('/community') ? 'page' : undefined}
                    className={navLinkClass(isActive('/community'))}
                >
                    Comunidad
                </Link>

                <Link
                    to="/questions"
                    aria-current={isActive('/questions') ? 'page' : undefined}
                    className={navLinkClass(isActive('/questions'))}
                >
                    Preguntas
                </Link>
            </nav>

            {/* Buscador + CTA Crear + Notificaciones + Cuenta (Desktop y Tablet) */}
            <div className="hidden md:flex md:items-center md:gap-2 lg:gap-3 shrink-0">
                <div className="hidden lg:block">
                    <SearchBar className="w-44 xl:w-64" />
                </div>

                <Link
                    to="/crear"
                    aria-current={isActive('/crear') ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-1.5 rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821] ${
                        isActive('/crear')
                            ? 'bg-[#72851d] text-white ring-1 ring-[#a3bd2b]/50'
                            : 'bg-[#829821] hover:bg-[#72851d] text-white'
                    }`}
                >
                    <span>+</span>
                    <span className="hidden xl:inline">Crear Proyecto</span>
                    <span className="xl:hidden">Crear</span>
                </Link>

                <NotificationBell />

                {user && (
                    <Link
                        to={`/profile/${user.register_id}`}
                        aria-current={
                            location.pathname.startsWith('/profile') ? 'page' : undefined
                        }
                        className={navLinkClass(location.pathname.startsWith('/profile'))}
                    >
                        <span className="text-xs lg:text-sm">Cuenta</span>
                    </Link>
                )}

                <Auth />
            </div>

            {/* Menú móvil (hasta md) */}
            <div className="md:hidden flex items-center">
                <HeaderMobile />
            </div>
        </header>
    );
};
