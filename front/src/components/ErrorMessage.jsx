import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export const ErrorMessage = ({ message }) => {
    return (
        <div className="flex-grow flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 p-8 text-center shadow-sm">
                <span className="text-4xl block mb-3">⚠️</span>
                <h2 className="text-lg font-bold text-zinc-900 mb-2">
                    Ha ocurrido un problema
                </h2>
                <p className="text-sm text-zinc-600 mb-6">
                    {message || 'No se pudo cargar el contenido solicitado.'}
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#829821] hover:bg-[#72851d] text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
                >
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
};

ErrorMessage.propTypes = {
    message: PropTypes.string,
};
