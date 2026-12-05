import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { validateCompanyService } from '../services/userService';
import { toast } from 'react-hot-toast';
import { FiAlertCircle, FiCheckCircle, FiLoader } from 'react-icons/fi';

export const ValidateCompanyPage = () => {
    const { id } = useParams();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const run = async () => {
            try {
                await validateCompanyService(id);
                if (isMounted) {
                    toast.success('¡Empresa validada correctamente!');
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || 'Error al validar la empresa');
                    toast.error(err.message || 'Error al validar la empresa');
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
                        ? 'Validando empresa...'
                        : error
                        ? 'Error al validar empresa'
                        : 'Empresa validada correctamente'}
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
                            Procesando la validación de la cuenta de empresa...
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
                        <div className="w-12 h-12 rounded-2xl bg-status-success/10 border border-status-success/30 text-status-success flex items-center justify-center">
                            <FiCheckCircle size={24} aria-hidden="true" />
                        </div>
                        <p className="text-sm text-ink-secondary">
                            La cuenta de empresa ya ha sido activada y verificada.
                        </p>
                    </div>
                )}

                <Link
                    to="/login"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    Ir a Iniciar Sesión
                </Link>
            </div>
        </main>
    );
};
