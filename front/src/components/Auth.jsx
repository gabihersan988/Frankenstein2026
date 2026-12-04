import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const Auth = () => {
    const { user, logout } = useContext(AuthContext);

    return user ? (
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => logout()}
                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm flex items-center gap-1.5"
            >
                <span>🚪</span>
                <span>Cerrar Sesión</span>
            </button>
        </div>
    ) : (
        <div className="flex items-center gap-2">
            <Link
                to="/login"
                className="text-zinc-300 hover:text-zinc-50 text-xs lg:text-sm font-medium px-2 py-1 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821]"
            >
                Entrar
            </Link>
            <Link
                to="/register"
                className="bg-zinc-800/70 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs lg:text-sm font-semibold shadow-sm transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#829821]"
            >
                Registrarme
            </Link>
        </div>
    );
};

