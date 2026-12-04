import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { validateCompanyService } from '../services/userService';
import { toast } from 'react-hot-toast';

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
                        ? 'Validando empresa...'
                        : error
                        ? 'Error al validar empresa'
                        : 'Empresa validada correctamente'}
                </h1>
                <p className="text-sm text-zinc-600 mb-6">
                    {loading
                        ? 'Procesando la validación de la cuenta de empresa...'
                        : error
                        ? error
                        : 'La cuenta de empresa ya ha sido activada y verificada.'}
                </p>
                <Link
                    to="/login"
                    className="inline-flex px-5 py-2.5 bg-[#829821] hover:bg-[#72851d] text-white text-sm font-semibold rounded-xl shadow-sm transition-colors"
                >
                    Ir a Iniciar Sesión
                </Link>
            </div>
        </main>
    );
};
