import { useState, useEffect, useRef, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Auth } from './Auth';
import { AuthContext } from '../context/AuthContext';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { SearchBar } from './UI/SearchBar';
import { NotificationBell } from './Notifications/NotificationBell';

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
        `flex items-center gap-2.5 px-3 py-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821] ${
            active
                ? 'bg-[#829821]/15 text-[#a3bd2b] font-bold border border-[#829821]/30'
                : 'text-zinc-200 hover:text-zinc-50 hover:bg-zinc-900'
        }`;

    return (
        <div ref={menuRef} className="flex items-center gap-2">
            <NotificationBell />
            <button
                type="button"
                onClick={toggleMenu}
                className="text-zinc-100 hover:text-[#a3bd2b] p-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821] transition-colors"
                aria-label="Menú principal"
                aria-expanded={isOpen}
            >
                {isOpen ? (
                    <AiOutlineClose className="text-2xl" />
                ) : (
                    <AiOutlineMenu className="text-2xl" />
                )}
            </button>

            {isOpen && (
                <nav
                    aria-label="Menú móvil"
                    className="bg-zinc-950 text-zinc-50 absolute top-full left-0 right-0 border-b border-zinc-800 shadow-2xl p-5 z-50 animate-fadeIn max-h-[calc(100dvh-4rem)] overflow-y-auto"
                >
                    <div className="flex flex-col space-y-4">
                        <div className="w-full">
                            <SearchBar className="w-full" />
                        </div>

                        <div className="flex flex-col space-y-1.5 pt-2 border-t border-zinc-800 text-sm font-semibold">
                            <Link
                                to="/"
                                aria-current={isActive('/') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/'))}
                                onClick={closeMenu}
                            >
                                <span>🏠</span>
                                <span>Explorar Feed</span>
                            </Link>

                            <Link
                                to="/projects"
                                aria-current={isActive('/projects') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/projects'))}
                                onClick={closeMenu}
                            >
                                <span>🎨</span>
                                <span>Proyectos</span>
                            </Link>

                            <Link
                                to="/community"
                                aria-current={isActive('/community') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/community'))}
                                onClick={closeMenu}
                            >
                                <span>🌐</span>
                                <span>Comunidad</span>
                            </Link>

                            <Link
                                to="/questions"
                                aria-current={isActive('/questions') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/questions'))}
                                onClick={closeMenu}
                            >
                                <span>💬</span>
                                <span>Preguntas</span>
                            </Link>

                            <Link
                                to="/crear"
                                aria-current={isActive('/crear') ? 'page' : undefined}
                                className={mobileLinkClass(isActive('/crear'))}
                                onClick={closeMenu}
                            >
                                <span>➕</span>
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
                                    <span>👤</span>
                                    <span>Mi Cuenta</span>
                                </Link>
                            )}
                        </div>

                        <div className="pt-3 border-t border-zinc-800 flex justify-center">
                            <Auth />
                        </div>
                    </div>
                </nav>
            )}
        </div>
    );
};

export default HeaderMobile;
