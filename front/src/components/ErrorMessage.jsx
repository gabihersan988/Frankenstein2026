import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiAlertTriangle } from 'react-icons/fi';

export const ErrorMessage = ({ message }) => {
    return (
        <div className="flex-grow flex items-center justify-center px-4 py-12">
            <div
                role="alert"
                className="fk-card w-full max-w-md p-6 sm:p-8 text-center"
            >
                <div
                    aria-hidden="true"
                    className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-status-danger flex items-center justify-center"
                >
                    <FiAlertTriangle size={24} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-ink-primary mb-2">
                    Ha ocurrido un problema
                </h2>
                <p className="text-sm text-ink-secondary mb-6 leading-relaxed break-words">
                    {message || 'No se pudo cargar el contenido solicitado.'}
                </p>
                <Link
                    to="/"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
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
