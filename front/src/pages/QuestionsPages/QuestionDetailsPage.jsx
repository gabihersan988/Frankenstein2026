import { Link, useParams } from 'react-router-dom';
import useQuestion from '../../hooks/QuestionsHook/useQuestion.js';
import Loading from '../../components/loading.jsx';
import ResponsesListItem from '../../components/ResponsesComponents/ResponsesListItem.jsx';
import useResponses from '../../hooks/ResponsesHook/useResponses.js';
import NewResponseForm from '../../forms/ResponseForm/NewResponseForm.jsx';
import QuestionDetailsInfo from '../../components/QuestionsComponents/QuestionDetailsInfo';
import { useState } from 'react';
import {
    FiAlertCircle,
    FiArrowLeft,
    FiMessageCircle,
    FiMessageSquare,
} from 'react-icons/fi';

const QuestionDetailsPage = () => {
    const [idResponse, setIdResponse] = useState(null);
    const { id } = useParams();

    const { responses, loading, addResponseVote } = useResponses(id, idResponse);
    const { question, loading: questionLoading } = useQuestion(id);

    return (
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
            {questionLoading && !question ? (
                <div className="py-20 flex justify-center">
                    <Loading label="Cargando pregunta..." />
                </div>
            ) : question ? (
                <>
                    {/* Pregunta principal */}
                    <QuestionDetailsInfo
                        question_title={question.question_title}
                        question_technology={question.technology}
                        question_description={question.question_description}
                        created_at={question.created_at}
                        user_id={question.user_id}
                        author_name={
                            question.profile_name && question.profile_lastname
                                ? `${question.profile_name} ${question.profile_lastname}`
                                : question.profile_username ||
                                  question.usernameOfRegister ||
                                  'Usuario'
                        }
                        author_avatar={question.avatar}
                    />

                    {/* Formulario para añadir respuesta */}
                    <NewResponseForm setIdResponse={setIdResponse} />

                    {/* Listado de respuestas */}
                    <section aria-label="Respuestas" className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
                            <h2 className="text-lg font-bold text-ink-primary flex items-center gap-2">
                                <FiMessageSquare
                                    size={18}
                                    aria-hidden="true"
                                    className="text-ink-secondary shrink-0"
                                />
                                <span>Respuestas ({responses ? responses.length : 0})</span>
                            </h2>
                        </div>

                        {loading && responses.length === 0 ? (
                            <div className="py-8 flex justify-center">
                                <Loading label="Cargando respuestas..." />
                            </div>
                        ) : responses.length === 0 ? (
                            <div className="fk-card p-8 text-center">
                                <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-3">
                                    <FiMessageCircle size={22} aria-hidden="true" />
                                </div>
                                <p className="text-sm font-semibold text-ink-primary">
                                    Aún no hay respuestas para esta consulta.
                                </p>
                                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                                    Sé el primero en compartir tu experiencia.
                                </p>
                            </div>
                        ) : (
                            <ul className="space-y-4">
                                {responses.map((response) => (
                                    <ResponsesListItem
                                        key={response.response_id}
                                        response={response}
                                        addResponseVote={addResponseVote}
                                    />
                                ))}
                            </ul>
                        )}
                    </section>
                </>
            ) : (
                <section
                    aria-label="Pregunta no encontrada"
                    className="fk-card p-8 sm:p-10 text-center max-w-lg mx-auto my-8"
                >
                    <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-3">
                        <FiAlertCircle size={22} aria-hidden="true" />
                    </div>
                    <h1 className="text-lg font-bold text-ink-primary mb-1">
                        No se encontró la pregunta solicitada.
                    </h1>
                    <p className="text-xs sm:text-sm text-ink-secondary mb-6">
                        Es posible que haya sido eliminada o que el enlace no sea correcto.
                    </p>
                    <Link
                        to="/questions"
                        className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiArrowLeft size={16} aria-hidden="true" />
                        <span>Volver a preguntas</span>
                    </Link>
                </section>
            )}
        </main>
    );
};

export default QuestionDetailsPage;

