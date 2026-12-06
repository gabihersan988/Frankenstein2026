import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiInfo, FiKey, FiLoader } from 'react-icons/fi';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ForgotPasswordPage = () => {
    const { authFP } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const hasDemoNotice =
        import.meta.env.VITE_DEMO_MODE === 'true' ||
        Boolean(import.meta.env.VITE_DEMO_EMAIL?.trim());

    const validateEmail = (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Campo obligatorio';
        if (!EMAIL_PATTERN.test(trimmed)) return 'No es un email válido';
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationMessage = validateEmail(email);
        if (validationMessage) {
            setEmailError(validationMessage);
            return;
        }

        try {
            setLoading(true);
            setEmailError('');
            await authFP(email.trim());
            toast.success('Si el correo existe, recibirás un enlace de recuperación');
            navigate('/login');
        } catch (error) {
            toast.error(error.message || 'Ha ocurrido un problema al solicitar el reseteo');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex-grow flex items-center justify-center px-4 py-12 w-full">
            <div className="fk-card w-full max-w-md p-6 sm:p-8">
                <div className="text-center mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-brand-tint border border-brand-tint-border text-brand-text flex items-center justify-center mx-auto mb-3">
                        <FiKey size={24} aria-hidden="true" />
                    </div>
                    <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                        Recuperar Contraseña
                    </h1>
                    <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                        Introduce tu correo electrónico registrado y te enviaremos las instrucciones de restablecimiento.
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
                                El envío de correos de recuperación no está disponible en esta demo. Puedes volver al login para usar la cuenta demo.
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex items-center min-h-[44px] font-semibold text-brand-text hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                Volver al inicio de sesión demo
                            </Link>
                        </div>
                    </div>
                )}

                <form noValidate onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="fk-label">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="tu@email.com"
                            aria-invalid={Boolean(emailError)}
                            aria-describedby={emailError ? 'forgot-email-error' : undefined}
                            className={`fk-input ${
                                emailError ? 'border-status-danger focus:border-status-danger' : ''
                            }`}
                            value={email}
                            onChange={(e) => {
                                const next = e.target.value;
                                setEmail(next);
                                if (emailError) {
                                    setEmailError(validateEmail(next));
                                }
                            }}
                            onBlur={() => {
                                if (email.trim()) {
                                    setEmailError(validateEmail(email));
                                }
                            }}
                            autoComplete="email"
                            required
                        />
                        {emailError && (
                            <p id="forgot-email-error" role="alert" className="fk-error-text">
                                {emailError}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !email.trim()}
                        aria-busy={loading}
                        className="fk-btn-primary w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        {loading ? (
                            <>
                                <FiLoader size={16} className="animate-spin" aria-hidden="true" />
                                <span>Enviando enlace...</span>
                            </>
                        ) : (
                            <span>Enviar enlace de recuperación</span>
                        )}
                    </button>
                </form>

                <div className="text-center pt-4 mt-5 border-t border-border-subtle text-xs sm:text-sm text-ink-secondary">
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 font-medium text-brand-text hover:underline rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiArrowLeft size={15} aria-hidden="true" />
                        <span>Volver al inicio de sesión</span>
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default ForgotPasswordPage;

