import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Loading from '../../components/loading';
import { toast } from 'react-hot-toast';
import { insertQuestionService } from '../../services/questionService';
import { AuthContext } from '../../context/AuthContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { questionSchema } from '../../../schemas/questionSchema';
import {
    FiArrowLeft,
    FiArrowRight,
    FiHelpCircle,
    FiLock,
} from 'react-icons/fi';

const NewQuestionForm = () => {
    const navigate = useNavigate();
    const { token, user } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(questionSchema),
    });

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            const formData = new FormData();
            for (const key in data) {
                formData.append(key, data[key]);
            }

            await insertQuestionService({
                data: formData,
                token,
            });

            toast.success('Pregunta creada exitosamente');
            navigate('/questions');
        } catch (err) {
            console.error(err);
            toast.error('Ha habido un problema al publicar la pregunta');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <section
                aria-label="Iniciar sesión para preguntar"
                className="fk-card max-w-md mx-auto my-12 p-8 text-center"
            >
                <div className="w-14 h-14 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-4">
                    <FiLock size={24} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink-primary mb-2">
                    Inicia sesión para preguntar
                </h2>
                <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
                    Debes contar con una cuenta activa en Frankenstein para participar en la comunidad técnica.
                </p>
                <Link
                    to="/login"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <span>Iniciar Sesión</span>
                    <FiArrowRight size={15} aria-hidden="true" />
                </Link>
            </section>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8 w-full">
            <div className="fk-card p-6 sm:p-8">
                {/* Cabecera del formulario */}
                <div className="mb-6 pb-4 border-b border-border-subtle">
                    <Link
                        to="/questions"
                        className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 -my-2 lg:my-0 text-xs sm:text-sm font-semibold text-ink-secondary hover:text-ink-primary active:text-ink-primary transition-colors mb-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiArrowLeft size={14} aria-hidden="true" />
                        <span>Volver a preguntas</span>
                    </Link>
                    <h1 className="text-2xl font-bold text-ink-primary tracking-tight flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-brand-subtle text-brand-ink border border-border-subtle inline-flex items-center justify-center shrink-0">
                            <FiHelpCircle size={18} aria-hidden="true" />
                        </span>
                        <span>Formular una Pregunta</span>
                    </h1>
                    <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
                        Sé específico e incluye la tecnología y contexto necesario para recibir respuestas rápidas y de calidad.
                    </p>
                </div>

                <form
                    noValidate
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >
                    {/* Título de la pregunta */}
                    <div>
                        <label
                            htmlFor="question_title"
                            className="fk-label"
                        >
                            Título descriptivo
                        </label>
                        <input
                            className="fk-input"
                            type="text"
                            name="question_title"
                            id="question_title"
                            aria-invalid={errors.question_title ? 'true' : 'false'}
                            aria-describedby={
                                errors.question_title ? 'question_title-error' : undefined
                            }
                            placeholder="Ej: ¿Cómo optimizar un renderizado condicional en React 18?"
                            {...register('question_title')}
                        />
                        {errors.question_title && (
                            <p
                                id="question_title-error"
                                role="alert"
                                className="fk-error-text mt-1"
                            >
                                {errors.question_title?.message}
                            </p>
                        )}
                    </div>

                    {/* Tecnología */}
                    <div>
                        <label
                            htmlFor="technology"
                            className="fk-label"
                        >
                            Tecnología o Lenguaje
                        </label>
                        <input
                            className="fk-input"
                            type="text"
                            name="technology"
                            id="technology"
                            aria-invalid={errors.technology ? 'true' : 'false'}
                            aria-describedby={
                                errors.technology ? 'technology-error' : undefined
                            }
                            placeholder="Ej: React, Node.js, Python, Tailwind, Docker..."
                            {...register('technology')}
                        />
                        {errors.technology && (
                            <p
                                id="technology-error"
                                role="alert"
                                className="fk-error-text mt-1"
                            >
                                {errors.technology?.message}
                            </p>
                        )}
                    </div>

                    {/* Descripción */}
                    <div>
                        <label
                            htmlFor="question_description"
                            className="fk-label"
                        >
                            Detalle del problema y qué has intentado
                        </label>
                        <textarea
                            className="fk-input resize-none min-h-[140px]"
                            name="question_description"
                            id="question_description"
                            rows="6"
                            aria-invalid={errors.question_description ? 'true' : 'false'}
                            aria-describedby={
                                errors.question_description
                                    ? 'question_description-error'
                                    : undefined
                            }
                            placeholder="Explica qué quieres lograr, qué código o configuración tienes y el error exacto que recibes..."
                            {...register('question_description')}
                        />
                        {errors.question_description && (
                            <p
                                id="question_description-error"
                                role="alert"
                                className="fk-error-text mt-1"
                            >
                                {errors.question_description?.message}
                            </p>
                        )}
                    </div>

                    {/* Botón de envío */}
                    <div className="pt-2">
                        {loading ? (
                            <div className="py-2 flex justify-center">
                                <Loading label="Publicando pregunta..." />
                            </div>
                        ) : (
                            <button
                                type="submit"
                                disabled={loading}
                                className="fk-btn-primary w-full py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                <span>Publicar Pregunta en la Comunidad</span>
                                <FiArrowRight size={16} aria-hidden="true" />
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewQuestionForm;

