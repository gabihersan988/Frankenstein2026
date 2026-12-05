import Loading from '../../components/loading';
import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import { insertResponseService } from '../../services/responsesService';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useParams } from 'react-router-dom';
import useQuestion from '../../hooks/QuestionsHook/useQuestion';
import { useProfile } from '../../hooks/profilehook/useProfile';
import {
    FiAlertTriangle,
    FiArrowRight,
    FiEdit3,
    FiMessageSquare,
} from 'react-icons/fi';

const NewResponseForm = ({ setIdResponse }) => {
    const [response_text, setResponse_text] = useState('');
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const { token, user } = useContext(AuthContext);
    const { question } = useQuestion(id, token);
    const { profile } = useProfile(user?.register_id);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!response_text.trim()) return;

        try {
            setLoading(true);
            const data = await insertResponseService(
                response_text,
                token,
                question.question_id
            );

            setIdResponse(data.resposeID);
            setResponse_text('');
            toast.success('Respuesta publicada con éxito');
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <section
                aria-label="Iniciar sesión para responder"
                className="fk-card p-6 text-center"
            >
                <div className="w-12 h-12 bg-brand-subtle text-brand-ink border border-border-subtle rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <FiEdit3 size={20} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-ink-primary mb-1">
                    ¿Conoces la solución a esta consulta?
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary mb-4 max-w-sm mx-auto leading-relaxed">
                    Inicia sesión en tu cuenta para aportar tu respuesta y ayudar a la comunidad.
                </p>
                <Link
                    to="/login"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <span>Iniciar sesión para responder</span>
                    <FiArrowRight size={15} aria-hidden="true" />
                </Link>
            </section>
        );
    }

    const canRespond =
        profile?.profile_role !== 'student' ||
        user?.register_id === question?.user_id;

    if (!canRespond) {
        return (
            <div
                role="note"
                className="fk-card p-5 border-status-warning/40 bg-status-warning/10 flex items-start gap-3 text-sm text-ink-primary"
            >
                <FiAlertTriangle
                    size={18}
                    aria-hidden="true"
                    className="text-status-warning shrink-0 mt-0.5"
                />
                <p className="font-medium leading-relaxed">
                    Solo expertos, empresas o el autor pueden responder preguntas.
                </p>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="fk-card p-5 sm:p-6 space-y-4"
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                    htmlFor="response_text"
                    className="text-base font-bold text-ink-primary flex items-center gap-2 cursor-pointer"
                >
                    <FiMessageSquare
                        size={18}
                        aria-hidden="true"
                        className="text-ink-secondary shrink-0"
                    />
                    <span>Tu Respuesta Técnica</span>
                </label>
                <span className="text-xs text-ink-muted tabular-nums">
                    {response_text.length} caracteres
                </span>
            </div>

            <textarea
                className="fk-input resize-none min-h-[112px]"
                name="response_text"
                id="response_text"
                value={response_text}
                onChange={(e) => setResponse_text(e.target.value)}
                required
                placeholder="Escribe una explicación clara o comparte un snippet de solución..."
                rows="4"
            />

            <div className="flex justify-end">
                {loading ? (
                    <Loading label="Publicando respuesta..." />
                ) : (
                    <button
                        type="submit"
                        disabled={loading || !response_text.trim()}
                        className="fk-btn-primary w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <span>Publicar Respuesta</span>
                        <FiArrowRight size={15} aria-hidden="true" />
                    </button>
                )}
            </div>
        </form>
    );
};

NewResponseForm.propTypes = {
    setIdResponse: PropTypes.any,
};

export default NewResponseForm;

