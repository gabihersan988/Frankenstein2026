import { Link, useLocation } from 'react-router-dom';
import { Auth } from './Auth';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useContext } from 'react';
import HeaderMobile from './HeaderMobile';
import { SearchBar } from './UI/SearchBar';
import { NotificationBell } from './Notifications/NotificationBell';
import { ThemeSelector } from './UI/ThemeSelector';

export const Header = () => {
    const { user } = useContext(AuthContext);
    const { resolvedTheme } = useTheme();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;
    const logoSrc =
        resolvedTheme === 'dark' ? '/frankenstein.png' : '/frankenstein-light.png';

    const navLinkClass = (active) =>
        `inline-flex items-center min-h-[44px] lg:min-h-[36px] transition-colors py-1.5 px-1.5 lg:px-2 rounded-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
            active
                ? 'text-brand-text font-bold bg-brand-tint'
                : 'text-ink-secondary hover:text-ink-primary hover:bg-elevated'
        }`;

    return (
        <header className="bg-surface border-b border-border-subtle px-2.5 sm:px-4 lg:px-6 py-2.5 lg:py-3 top-0 flex items-center justify-between gap-1 lg:gap-3 shadow-sm sticky z-50 transition-colors">
            {/* Logo */}
            <div className="flex items-center shrink-0">
                <Link
                    to="/"
                    aria-label="Ir al inicio de Frankenstein"
                    className="inline-flex items-center min-h-[44px] lg:min-h-0 gap-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <img
                        src={logoSrc}
                        className="h-8 sm:h-9 lg:h-10 object-contain transition-transform group-hover:scale-105"
                        alt="Frankenstein Logo"
                    />
                </Link>
            </div>

            {/* Navegación Desktop y Tablet (a partir de md) */}
            <nav
                aria-label="Navegación principal"
                className="hidden md:flex md:items-center md:gap-0.5 lg:gap-1.5 xl:gap-2 text-xs lg:text-sm font-medium shrink-0"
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

            {/* Buscador + Selector de Tema + CTA Crear + Notificaciones + Cuenta (Desktop y Tablet) */}
            <div className="hidden md:flex md:items-center md:gap-1 lg:gap-2 shrink-0">
                <div className="hidden lg:block">
                    <SearchBar className="w-36 2xl:w-52" />
                </div>

                <ThemeSelector compact={true} />

                <Link
                    to="/crear"
                    aria-current={isActive('/crear') ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 px-2 lg:px-3 py-1.5 min-h-[44px] lg:min-h-[36px] rounded-xl text-xs lg:text-sm font-semibold whitespace-nowrap border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                        isActive('/crear')
                            ? 'bg-brand-tint text-brand-text border-brand-text/40 shadow-sm'
                            : 'bg-brand-tint text-brand-text border-brand-tint-border hover:bg-elevated hover:border-border-strong'
                    }`}
                >
                    <span aria-hidden="true">+</span>
                    <span className="hidden 2xl:inline">Crear Proyecto</span>
                    <span className="2xl:hidden">Crear</span>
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

                <Auth compactOnTablet={true} />
            </div>

            {/* Menú móvil (hasta md) */}
            <div className="md:hidden flex items-center">
                <HeaderMobile />
            </div>
        </header>
    );
};
