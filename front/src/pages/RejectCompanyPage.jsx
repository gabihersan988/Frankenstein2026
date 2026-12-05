import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { rejectCompanyService } from '../services/userService';
import { toast } from 'react-hot-toast';
import { FiAlertCircle, FiLoader, FiXCircle } from 'react-icons/fi';

export const RejectCompanyPage = () => {
    const { id } = useParams();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const run = async () => {
            try {
                await rejectCompanyService(id);
                if (isMounted) {
                    toast.success('Empresa rechazada');
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'Error al rechazar la empresa');
                    toast.error(err.message || 'Error al rechazar la empresa');
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        if (id) {
            setLoading(true);
            setError(null);
            run();
        }
        return () => {
            isMounted = false;
        };
    }, [id]);

    return (
        <main className="flex-grow flex items-center justify-center px-4 py-12 w-full">
            <div className="fk-card w-full max-w-md p-6 sm:p-8 text-center">
                <img
                    loading="lazy"
                    src="/franki-icono.png"
                    className="mx-auto mb-4 w-16 h-16 object-contain"
                    alt="Frankenstein Logo"
                />
                <h1 className="text-2xl font-bold text-ink-primary mb-3">
                    {loading
                        ? 'Procesando solicitud...'
                        : error
                        ? 'Error al rechazar empresa'
                        : 'Empresa rechazada'}
                </h1>

                {loading ? (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex flex-col items-center gap-3 mb-6"
                    >
                        <FiLoader
                            size={24}
                            className="animate-spin text-brand-text"
                            aria-hidden="true"
                        />
                        <p className="text-sm text-ink-secondary">
                            Actualizando el estado de la solicitud...
                        </p>
                    </div>
                ) : error ? (
                    <div
                        role="alert"
                        className="flex flex-col items-center gap-3 mb-6"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-status-danger/10 border border-status-danger/30 text-status-danger flex items-center justify-center">
                            <FiAlertCircle size={24} aria-hidden="true" />
                        </div>
                        <p className="text-sm font-medium text-status-danger">{error}</p>
                    </div>
                ) : (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex flex-col items-center gap-3 mb-6"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-status-warning/10 border border-status-warning/30 text-status-warning flex items-center justify-center">
                            <FiXCircle size={24} aria-hidden="true" />
                        </div>
                        <p className="text-sm text-ink-secondary">
                            La solicitud de registro de empresa ha sido rechazada.
                        </p>
                    </div>
                )}

                <Link
                    to="/"
                    className="fk-btn-primary"
                >
                    Volver al inicio
                </Link>
            </div>
        </main>
    );
};
