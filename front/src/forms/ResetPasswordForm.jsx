import { useState } from 'react';
import { ResetPassword } from '../services/userService';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
    FiAlertCircle,
    FiArrowLeft,
    FiEye,
    FiEyeOff,
    FiLoader,
    FiLock,
} from 'react-icons/fi';

const ResetPasswordForm = () => {
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [confirmError, setConfirmError] = useState('');
    const [submitError, setSubmitError] = useState('');
    const [loading, setLoading] = useState(false);
    const { id, token } = useParams();
    const navigate = useNavigate();

    const validateMatch = (pass1, pass2) => {
        if (pass2 && pass1 !== pass2) {
            return 'Las contraseñas no coinciden';
        }
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');

        if (password !== password2) {
            setConfirmError('Las contraseñas no coinciden');
            toast.error('Las contraseñas no coinciden');
            return;
        }

        try {
            setLoading(true);
            setConfirmError('');
            await ResetPassword(id, token, password, password2);
            toast.success('Contraseña restablecida con éxito');
            navigate('/login');
        } catch (err) {
            const msg = err.message || 'Error al restablecer la contraseña';
            setSubmitError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex-grow flex items-center justify-center px-4 py-12 w-full">
            <div className="fk-card w-full max-w-md p-6 sm:p-8">
                <div className="text-center mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-brand-tint border border-brand-tint-border text-brand-text flex items-center justify-center mx-auto mb-3">
                        <FiLock size={24} aria-hidden="true" />
                    </div>
                    <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                        Nueva Contraseña
                    </h1>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                        Establece una nueva clave segura para acceder a tu cuenta.
                    </p>
                </div>

                <form noValidate onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="password" className="fk-label">
                            Nueva Contraseña
                        </label>
                        <div className="relative">
                            <input
                                className="fk-input pr-12"
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => {
                                    const next = e.target.value;
                                    setPassword(next);
                                    if (confirmError) {
                                        setConfirmError(validateMatch(next, password2));
                                    }
                                }}
                                placeholder="Mínimo 8 caracteres"
                                required
                            />
                            <button
                                type="button"
                                aria-label={
                                    showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                                }
                                aria-pressed={showPassword}
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 w-11 min-h-[44px] flex items-center justify-center text-ink-secondary hover:text-ink-primary rounded-r-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                {showPassword ? (
                                    <FiEye size={17} className="text-brand-text" aria-hidden="true" />
                                ) : (
                                    <FiEyeOff size={17} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password2" className="fk-label">
                            Repite la Contraseña
                        </label>
                        <div className="relative">
                            <input
                                className={`fk-input pr-12 ${
                                    confirmError
                                        ? 'border-status-danger focus:border-status-danger'
                                        : ''
                                }`}
                                type={showPassword2 ? 'text' : 'password'}
                                id="password2"
                                name="password2"
                                autoComplete="new-password"
                                aria-invalid={Boolean(confirmError)}
                                aria-describedby={confirmError ? 'reset-password2-error' : undefined}
                                value={password2}
                                onChange={(e) => {
                                    const next = e.target.value;
                                    setPassword2(next);
                                    if (confirmError) {
                                        setConfirmError(validateMatch(password, next));
                                    }
                                }}
                                onBlur={() => setConfirmError(validateMatch(password, password2))}
                                placeholder="Repite la clave exactamente"
                                required
                            />
                            <button
                                type="button"
                                aria-label={
                                    showPassword2
                                        ? 'Ocultar confirmación de contraseña'
                                        : 'Mostrar confirmación de contraseña'
                                }
                                aria-pressed={showPassword2}
                                onClick={() => setShowPassword2((prev) => !prev)}
                                className="absolute inset-y-0 right-0 w-11 min-h-[44px] flex items-center justify-center text-ink-secondary hover:text-ink-primary rounded-r-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                {showPassword2 ? (
                                    <FiEye size={17} className="text-brand-text" aria-hidden="true" />
                                ) : (
                                    <FiEyeOff size={17} aria-hidden="true" />
                                )}
                            </button>
                        </div>
                        {confirmError && (
                            <p id="reset-password2-error" role="alert" className="fk-error-text">
                                {confirmError}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !password || !password2}
                        aria-busy={loading}
                        className="fk-btn-primary w-full mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        {loading ? (
                            <>
                                <FiLoader size={16} className="animate-spin" aria-hidden="true" />
                                <span>Guardando nueva clave...</span>
                            </>
                        ) : (
                            <span>Actualizar Contraseña</span>
                        )}
                    </button>

                    {submitError && (
                        <div
                            role="alert"
                            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-status-danger/10 border border-status-danger/30 text-status-danger text-xs font-medium mt-2"
                        >
                            <FiAlertCircle size={15} aria-hidden="true" className="shrink-0" />
                            <span>{submitError}</span>
                        </div>
                    )}
                </form>

                <div className="text-center pt-4 mt-5 border-t border-border-subtle text-xs sm:text-sm text-ink-secondary">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 font-medium text-brand-text hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiArrowLeft size={15} aria-hidden="true" />
                        <span>Volver a inicio de sesión</span>
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default ResetPasswordForm;

