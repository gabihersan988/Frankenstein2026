import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCompass } from 'react-icons/fi';

export const NotFoundPage = () => {
    return (
        <main className="flex-grow flex items-center justify-center px-4 py-16">
            <div className="fk-card text-center max-w-md w-full mx-auto p-8">
                <FiCompass
                    size={48}
                    aria-hidden="true"
                    className="mx-auto mb-4 text-brand-text shrink-0"
                />
                <span className="text-xs font-bold text-brand-text tracking-widest uppercase">
                    Error 404
                </span>
                <h1 className="text-2xl font-extrabold text-ink-primary mt-1 mb-2">
                    Página no encontrada
                </h1>
                <p className="text-sm text-ink-secondary mb-6">
                    El experimento o ruta que buscas parece haberse perdido en el laboratorio de Frankenstein.
                </p>
                <Link
                    to="/"
                    className="fk-btn-primary"
                >
                    <FiArrowLeft size={16} aria-hidden="true" className="shrink-0" />
                    <span>Volver a la Página Principal</span>
                </Link>
            </div>
        </main>
    );
};
