import { useState, useEffect, useRef, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Auth } from './Auth';
import { AuthContext } from '../context/AuthContext';
import {
    FiFolder,
    FiGlobe,
    FiHome,
    FiMenu,
    FiMessageSquare,
    FiPlus,
    FiUser,
    FiX,
} from 'react-icons/fi';
import { SearchBar } from './UI/SearchBar';
import { NotificationBell } from './Notifications/NotificationBell';
import { ThemeSelector } from './UI/ThemeSelector';

const HeaderMobile = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useContext(AuthContext);
    const location = useLocation();
    const menuRef = useRef(null);

    const isActive = (path) => location.pathname === path;

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const mobileLinkClass = (active) =>
        `flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
            active
                ? 'bg-[var(--brand-tint)] text-[var(--brand-text)] font-bold border border-[var(--brand-tint-border)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
        }`;

    return (
        <div ref={menuRef} className="flex items-center gap-2">
            <NotificationBell />
            <button
                type="button"
                onClick={toggleMenu}
                className="text-[var(--text-primary)] hover:text-[var(--brand-text)] min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] transition-colors"
                aria-label="Menú principal"
                aria-expanded={isOpen}
            >
                {isOpen ? (
                    <FiX size={22} aria-hidden="true" className="shrink-0" />
                ) : (
                    <FiMenu size={22} aria-hidden="true" className="shrink-0" />
                )}
            </button>

            {isOpen && (
                <nav
                    aria-label="Menú móvil"
                    className="bg-[var(--bg-surface)] text-[var(--text-primary)] absolute top-full left-0 right-0 border-b border-[var(--border-subtle)] shadow-2xl p-5 z-50 animate-fadeIn max-h-[calc(100dvh-4rem)] overflow-y-auto"
                >
                    <div className="flex flex-col space-y-4">
                        <div className="w-full">
                            <SearchBar className="w-full" />
                        </div>

                        <div className="flex flex-col space-y-1.5 pt-2 border-t border-[var(--border-subtle)] text-sm font-semibold">
                            <Link
                                to="/"
                                aria-current={isActive('/') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/'))}
                                onClick={closeMenu}
                            >
                                <FiHome size={18} aria-hidden="true" className="shrink-0" />
                                <span>Explorar Feed</span>
                            </Link>

                            <Link
                                to="/projects"
                                aria-current={isActive('/projects') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/projects'))}
                                onClick={closeMenu}
                            >
                                <FiFolder size={18} aria-hidden="true" className="shrink-0" />
                                <span>Proyectos</span>
                            </Link>

                            <Link
                                to="/community"
                                aria-current={isActive('/community') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/community'))}
                                onClick={closeMenu}
                            >
                                <FiGlobe size={18} aria-hidden="true" className="shrink-0" />
                                <span>Comunidad</span>
                            </Link>

                            <Link
                                to="/questions"
                                aria-current={isActive('/questions') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/questions'))}
                                onClick={closeMenu}
                            >
                                <FiMessageSquare size={18} aria-hidden="true" className="shrink-0" />
                                <span>Preguntas</span>
                            </Link>

                            <Link
                                to="/crear"
                                aria-current={isActive('/crear') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/crear'))}
                                onClick={closeMenu}
                            >
                                <FiPlus size={18} aria-hidden="true" className="shrink-0" />
                                <span>Crear Proyecto</span>
                            </Link>

                            {user && (
                                <Link
                                    to={`/profile/${user.register_id}`}
                                    aria-current={
                                        location.pathname.startsWith('/profile')
                                            ? 'page'
                                            : undefined
                                    }
                                    className={mobileLinkClass(
                                        location.pathname.startsWith('/profile')
                                    )}
                                    onClick={closeMenu}
                                >
                                    <FiUser size={18} aria-hidden="true" className="shrink-0" />
                                    <span>Mi Cuenta</span>
                                </Link>
                            )}
                        </div>

                        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
                                    Tema
                                </span>
                                <ThemeSelector />
                            </div>

                            <div className="flex justify-center pt-1">
                                <Auth />
                            </div>
                        </div>
                    </div>
                </nav>
            )}
        </div>
    );
};

export default HeaderMobile;
