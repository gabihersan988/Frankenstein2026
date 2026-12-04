import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { rejectCompanyService } from '../services/userService';
import { toast } from 'react-hot-toast';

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
        if (id) run();
        return () => {
            isMounted = false;
        };
    }, [id]);

    return (
        <main className="flex-grow flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 p-8 text-center shadow-sm">
                <img
                    loading="lazy"
                    src="/franki-icono.png"
                    className="mx-auto mb-4 w-16 h-16 object-contain"
                    alt="Frankenstein Logo"
                />
                <h1 className="text-2xl font-bold text-zinc-900 mb-2">
                    {loading
                        ? 'Procesando solicitud...'
                        : error
                        ? 'Error al rechazar empresa'
                        : 'Empresa rechazada'}
                </h1>
                <p className="text-sm text-zinc-600 mb-6">
                    {loading
                        ? 'Actualizando el estado de la solicitud...'
                        : error
                        ? error
                        : 'La solicitud de registro de empresa ha sido rechazada.'}
                </p>
                <Link
                    to="/"
                    className="inline-flex px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
                >
                    Volver al inicio
                </Link>
            </div>
        </main>
    );
};
