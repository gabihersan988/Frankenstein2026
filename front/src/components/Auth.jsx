import { useContext } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

export const Auth = ({ compactOnTablet = false }) => {
    const { user, logout } = useContext(AuthContext);

    return user ? (
        <div className="flex items-center gap-3">
            {compactOnTablet ? (
                <button
                    type="button"
                    onClick={() => logout()}
                    aria-label="Cerrar sesión"
                    title="Cerrar sesión"
                    className="bg-elevated hover:bg-canvas text-ink-secondary hover:text-ink-primary border border-border-strong px-2 lg:px-3.5 py-1.5 min-h-[44px] min-w-[44px] lg:min-h-[36px] lg:min-w-0 rounded-xl text-xs font-semibold transition-all shadow-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiLogOut size={14} aria-hidden="true" className="shrink-0" />
                    <span className="lg:hidden">Salir</span>
                    <span className="hidden lg:inline">Cerrar Sesión</span>
                </button>
            ) : (
                <button
                    type="button"
                    onClick={() => logout()}
                    className="bg-[var(--bg-elevated)] hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-strong)] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                    <FiLogOut size={14} aria-hidden="true" className="shrink-0" />
                    <span>Cerrar Sesión</span>
                </button>
            )}
        </div>
    ) : (
        <div className="flex items-center gap-1.5 lg:gap-2">
            <Link
                to="/login"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs lg:text-sm font-medium px-2 py-1.5 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
                Entrar
            </Link>
            <Link
                to="/register"
                className="bg-[var(--bg-elevated)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-strong)] px-2.5 lg:px-3 py-1.5 rounded-xl text-xs lg:text-sm font-semibold shadow-sm transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
                Registrarme
            </Link>
        </div>
    );
};

Auth.propTypes = {
    compactOnTablet: PropTypes.bool,
};
