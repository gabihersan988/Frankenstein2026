import { useState } from 'react';
import { registerUserService } from '../services';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { registerSchema } from '../../schemas/registerSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiAlertCircle, FiEye, FiEyeOff, FiInfo, FiLoader } from 'react-icons/fi';

export const RegisterPage = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(registerSchema),
    });

    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const { errors, isValid, isSubmitting } = formState;
    const hasDemoNotice =
        import.meta.env.VITE_DEMO_MODE === 'true' ||
        Boolean(import.meta.env.VITE_DEMO_EMAIL?.trim());

    const onSubmit = async (data) => {
        setError('');
        try {
            await registerUserService({
                email: data.email,
                register_password: data.register_password,
            });
            navigate('/login');
            toast.success('¡Cuenta registrada! Revisa tu correo electrónico para activarla.', {
                duration: 6000,
            });
        } catch (error) {
            setError(error.message);
            toast.error(error.message);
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
                        Crea tu cuenta en Frankenstein
                    </h1>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                        Únete a la comunidad de desarrolladores y creativos.
                    </p>
                </div>

                {hasDemoNotice && (
                    <div
                        role="note"
                        className="mb-5 p-3.5 rounded-xl border border-brand-tint-border bg-brand-tint/60 text-xs sm:text-sm text-ink-secondary flex items-start gap-2.5"
                    >
                        <FiInfo size={16} className="text-brand-text shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-1.5">
                            <p className="leading-relaxed">
                                La activación por correo no está disponible en esta demo. Te recomendamos utilizar el acceso demo.
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex items-center min-h-[44px] font-semibold text-brand-text hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                Ir al inicio de sesión demo
                            </Link>
                        </div>
                    </div>
                )}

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
                            id="email"
                            name="email"
                            autoComplete="email"
                            placeholder="tu@email.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'register-email-error' : undefined}
                            className={`fk-input ${
                                errors.email ? 'border-status-danger focus:border-status-danger' : ''
                            }`}
                            {...register('email')}
                        />
                        {errors.email && (
                            <p id="register-email-error" role="alert" className="fk-error-text">
                                {errors.email?.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="register_password" className="fk-label">
                            Contraseña
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="register_password"
                                name="register_password"
                                autoComplete="new-password"
                                placeholder="Mínimo 8 caracteres"
                                aria-invalid={Boolean(errors.register_password)}
                                aria-describedby={
                                    errors.register_password ? 'register-password-error' : undefined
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
                            <p id="register-password-error" role="alert" className="fk-error-text">
                                {errors.register_password?.message}
                            </p>
                        )}
                    </div>

                    <p className="text-xs text-ink-muted text-center leading-relaxed pt-1">
                        Al registrarte aceptas las condiciones de uso y la política de privacidad de Frankenstein.
                    </p>

                    <button
                        disabled={!isValid || isSubmitting}
                        type="submit"
                        className="fk-btn-primary w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        {isSubmitting ? (
                            <>
                                <FiLoader size={16} className="animate-spin" aria-hidden="true" />
                                <span>Creando cuenta...</span>
                            </>
                        ) : (
                            <span>Crear mi cuenta</span>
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

                <div className="text-center pt-4 mt-5 border-t border-border-subtle text-xs sm:text-sm text-ink-secondary">
                    ¿Ya tienes una cuenta?{' '}
                    <Link
                        to="/login"
                        className="inline-flex items-center min-h-[44px] font-semibold text-brand-text hover:underline rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        Inicia sesión
                    </Link>
                </div>
            </div>
        </main>
    );
};

