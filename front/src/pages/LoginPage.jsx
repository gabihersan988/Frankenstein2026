import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { demoLoginService, loginUserService } from '../services';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { loginSchema } from '../../schemas/loginSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    FiAlertCircle,
    FiEye,
    FiEyeOff,
    FiHelpCircle,
    FiLoader,
} from 'react-icons/fi';

export const LoginPage = () => {
    const { register, handleSubmit, formState } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(loginSchema),
    });

    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [demoLoading, setDemoLoading] = useState(false);

    const { errors, isValid, isSubmitting } = formState;
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const hasDemoAccess = import.meta.env.VITE_DEMO_MODE === 'true';

    const handleDemoLogin = async () => {
        if (!hasDemoAccess || demoLoading) return;
        setError('');
        setDemoLoading(true);
        try {
            const token = await demoLoginService();
            login(token);
            navigate('/');
            toast.success('Sesión demo de solo lectura iniciada');
        } catch (err) {
            setError(err.message);
            toast.error(err.message);
        } finally {
            setDemoLoading(false);
        }
    };

    const onSubmit = async (data) => {
        setError('');
        try {
            const responseData = await loginUserService({
                email: data.email,
                register_password: data.register_password,
            });
            login(responseData);
            navigate('/');
            toast.success('¡Bienvenido de nuevo!');
        } catch (error) {
            setError(error.message);
            toast.error(error.response?.data?.error || error.message);
        }
    };

    return (
        <main className="flex-grow flex items-center justify-center px-4 py-12 w-full">
            <div className="fk-card w-full max-w-md p-6 sm:p-8">
                <div className="text-center mb-6">
                    <img
                        loading="lazy"
                        src="/franki-icono.png"
                        className="mx-auto mb-3 w-16 h-16 object-contain"
                        alt="Frankenstein Logo"
                    />
                    <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                        Inicia sesión en Frankenstein
                    </h1>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                        Conecta, aprende y comparte tus proyectos con la comunidad.
                    </p>
                </div>

                <form
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    <div>
                        <label htmlFor="email" className="fk-label">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            autoComplete="email"
                            placeholder="tu@email.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'login-email-error' : undefined}
                            className={`fk-input ${
                                errors.email ? 'border-status-danger focus:border-status-danger' : ''
                            }`}
                            {...register('email')}
                        />
                        {errors.email && (
                            <p id="login-email-error" role="alert" className="fk-error-text">
                                {errors.email?.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <div className="flex justify-between items-center gap-2 mb-1">
                            <label htmlFor="register_password" className="fk-label !mb-0">
                                Contraseña
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-xs text-brand-text hover:underline inline-flex items-center gap-1 font-medium min-h-[44px] px-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                <FiHelpCircle size={14} aria-hidden="true" />
                                <span>¿Olvidaste la clave?</span>
                            </Link>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="register_password"
                                name="register_password"
                                autoComplete="current-password"
                                placeholder="Tu contraseña"
                                aria-invalid={Boolean(errors.register_password)}
                                aria-describedby={
                                    errors.register_password ? 'login-password-error' : undefined
                                }
                                className={`fk-input pr-12 ${
                                    errors.register_password
                                        ? 'border-status-danger focus:border-status-danger'
                                        : ''
                                }`}
                                {...register('register_password')}
                            />

                            <button
                                type="button"
                                aria-label={
                                    showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                                }
                                aria-pressed={showPassword}
                                className="absolute inset-y-0 right-0 w-11 min-h-[44px] flex items-center justify-center text-ink-secondary hover:text-ink-primary rounded-r-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? (
                                    <FiEye size={17} className="text-brand-text" aria-hidden="true" />
                                ) : (
                                    <FiEyeOff size={17} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                        {errors.register_password && (
                            <p id="login-password-error" role="alert" className="fk-error-text">
                                {errors.register_password?.message}
                            </p>
                        )}
                    </div>

                    <p className="text-xs text-ink-muted text-center leading-relaxed pt-1">
                        Al entrar aceptas las condiciones de uso y la política de privacidad de Frankenstein.
                    </p>

                    <button
                        disabled={!isValid || isSubmitting}
                        type="submit"
                        className="fk-btn-primary w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        {isSubmitting ? (
                            <>
                                <FiLoader size={16} className="animate-spin" aria-hidden="true" />
                                <span>Entrando...</span>
                            </>
                        ) : (
                            <span>Entrar a mi cuenta</span>
                        )}
                    </button>

                    {error && (
                        <div
                            role="alert"
                            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-status-danger/10 border border-status-danger/30 text-status-danger text-xs font-medium mt-2"
                        >
                            <FiAlertCircle size={15} aria-hidden="true" className="shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}
                </form>

                {hasDemoAccess && (
                    <div className="mt-5 p-3.5 rounded-xl border border-border-subtle bg-surface-2/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <p className="text-xs sm:text-sm text-ink-secondary font-medium">
                            ¿Quieres explorar Frankenstein?
                        </p>
                        <button
                            type="button"
                            disabled={demoLoading}
                            onClick={handleDemoLogin}
                            className="fk-btn-secondary text-xs sm:text-sm min-h-[44px] px-3.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            {demoLoading ? 'Accediendo...' : 'Explorar demo (solo lectura)'}
                        </button>
                    </div>
                )}

                <div className="text-center pt-4 mt-5 border-t border-border-subtle text-xs sm:text-sm text-ink-secondary">
                    ¿Aún no tienes cuenta?{' '}
                    <Link
                        to="/register"
                        className="inline-flex items-center min-h-[44px] font-semibold text-brand-text hover:underline rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        Crea una cuenta gratis
                    </Link>
                </div>
            </div>
        </main>
    );
};

