import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { validateRegisterService } from '../services/userService';
import { toast } from 'react-hot-toast';
import { FiAlertCircle, FiCheckCircle, FiLoader } from 'react-icons/fi';

export const ValidatePage = () => {
    const { registrationCode } = useParams();

    const [error, setError] = useState(null);
    const [isValidating, setIsValidating] = useState(true);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        let isMounted = true;
        const validateAccount = async () => {
            try {
                await validateRegisterService(registrationCode);
                if (isMounted) {
                    setIsSuccess(true);
                    toast.success('¡Tu cuenta ha sido activada!');
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setIsValidating(false);
                }
            }
        };

        if (registrationCode) {
            setIsValidating(true);
            setIsSuccess(false);
            setError(null);
            validateAccount();
        }

        return () => {
            isMounted = false;
        };
    }, [registrationCode]);

    return (
        <main className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-10 w-full">
            <div className="fk-card flex flex-col items-center p-6 sm:p-8 max-w-lg w-full text-center">
                <h1 className="text-2xl sm:text-3xl text-ink-primary font-extrabold mb-4">
                    {isValidating
                        ? 'Validando cuenta...'
                        : isSuccess
                        ? '¡Cuenta Activada!'
                        : 'Error de Activación'}
                </h1>
                <img
                    loading="lazy"
                    src="/franki-icono.png"
                    className="self-center mt-2 mb-6 w-20 sm:w-24 lg:w-28"
                    alt="Logo Franki"
                />

                {isValidating && (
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
                        <p className="text-ink-secondary text-sm">
                            Estamos verificando tu código de activación...
                        </p>
                    </div>
                )}

                {isSuccess && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="flex flex-col items-center w-full"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-status-success/10 border border-status-success/30 text-status-success flex items-center justify-center mb-3">
                            <FiCheckCircle size={24} aria-hidden="true" />
                        </div>
                        <p className="text-status-success font-semibold mb-3">
                            ¡Tu usuario ha sido validado correctamente!
                        </p>
                        <p className="text-ink-secondary text-sm mb-6">
                            Ya puedes iniciar sesión con tu correo y contraseña para disfrutar de la comunidad.
                        </p>
                        <Link
                            className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            to="/login"
                        >
                            Iniciar sesión
                        </Link>
                    </div>
                )}

                {error && !isValidating && (
                    <div
                        role="alert"
                        className="flex flex-col items-center w-full"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-status-danger/10 border border-status-danger/30 text-status-danger flex items-center justify-center mb-3">
                            <FiAlertCircle size={24} aria-hidden="true" />
                        </div>
                        <p className="text-status-danger font-semibold mb-3">{error}</p>
                        <p className="text-ink-secondary text-sm mb-6">
                            Es posible que tu cuenta ya haya sido activada anteriormente o que el enlace haya expirado.
                        </p>
                        <Link
                            className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            to="/login"
                        >
                            Ir a Iniciar Sesión
                        </Link>
                    </div>
                )}

                <div className="mt-8 pt-4 border-t border-border-subtle text-xs text-ink-muted w-full">
                    ¿Necesitas ayuda?{' '}
                    <a
                        href="mailto:soporte@frankenstein.example"
                        className="inline-flex items-center min-h-[44px] px-1 text-brand-text font-medium hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        soporte@frankenstein.example
                    </a>
                </div>
            </div>
        </main>
    );
};
