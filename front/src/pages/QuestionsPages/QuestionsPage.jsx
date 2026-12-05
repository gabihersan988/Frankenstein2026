import useQuestions from '../../hooks/QuestionsHook/useQuestions.js';
import Loading from '../../components/loading';
import SearchForm from '../../forms/QuestionsForms/SearchQuestionForm';
import { QuestionCard } from '../../components/QuestionsComponents/QuestionCard.jsx';
import { Link } from 'react-router-dom';
import {
    FiChevronLeft,
    FiChevronRight,
    FiHelpCircle,
    FiMessageSquare,
    FiPlus,
} from 'react-icons/fi';

const QuestionsPage = () => {
    const {
        questions,
        setSearchParams,
        prevPage,
        currentPage,
        nextPage,
        loading,
    } = useQuestions();

    const handlePageChange = (targetPage) => {
        if (!targetPage) return;
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', String(targetPage));
            return next;
        });
    };

    return (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            {/* Cabecera / Hero de Preguntas */}
            <header className="flex flex-col md:flex-row md:items-end justify-between pb-6 mb-6 border-b border-border-subtle gap-4">
                <div className="min-w-0">
                    <span className="fk-badge-brand mb-2.5">
                        <FiMessageSquare size={13} aria-hidden="true" />
                        <span>Comunidad Técnica</span>
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight">
                        Preguntas y Discusiones
                    </h1>
                    <p className="text-sm text-ink-secondary mt-1 max-w-xl leading-relaxed">
                        Resuelve dudas de código, debate sobre tecnologías y colabora con otros desarrolladores.
                    </p>
                </div>
                <Link
                    to="/questions/newquestion"
                    className="fk-btn-primary self-start md:self-auto shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiPlus size={16} aria-hidden="true" />
                    <span>Hacer una Pregunta</span>
                </Link>
            </header>

            {/* Formulario de búsqueda / filtros */}
            <section aria-label="Filtrar preguntas" className="mb-6">
                <SearchForm setSearchParams={setSearchParams} loading={loading} />
            </section>

            {/* Listado de preguntas */}
            {loading && questions.length === 0 ? (
                <div className="py-16 flex justify-center">
                    <Loading label="Cargando preguntas..." />
                </div>
            ) : questions.length === 0 ? (
                <section
                    aria-label="Sin preguntas encontradas"
                    className="fk-card text-center py-14 sm:py-16 px-6 sm:px-8"
                >
                    <div className="w-14 h-14 bg-brand-subtle border border-border-subtle text-brand-ink rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <FiHelpCircle size={26} aria-hidden="true" />
                    </div>
                    <h2 className="text-lg font-bold text-ink-primary mb-1.5">
                        No se encontraron preguntas
                    </h2>
                    <p className="text-sm text-ink-secondary mb-6 max-w-sm mx-auto leading-relaxed">
                        Sé el primero en formular una duda o cambiar los filtros de búsqueda.
                    </p>
                    <Link
                        to="/questions/newquestion"
                        className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiPlus size={16} aria-hidden="true" />
                        <span>Formular Pregunta</span>
                    </Link>
                </section>
            ) : (
                <div className="space-y-6">
                    <section
                        aria-label="Listado de preguntas"
                        className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch"
                    >
                        {questions.map((question) => (
                            <QuestionCard
                                key={question.question_id}
                                question={question}
                            />
                        ))}
                    </section>

                    {/* Controles de paginación */}
                    <nav
                        aria-label="Paginación de preguntas"
                        className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-border-subtle"
                    >
                        <button
                            type="button"
                            onClick={() => handlePageChange(prevPage)}
                            disabled={!prevPage}
                            className="fk-btn-secondary px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <FiChevronLeft size={16} aria-hidden="true" />
                            <span>Anterior</span>
                        </button>

                        <span
                            aria-live="polite"
                            className="text-xs font-semibold uppercase tracking-wider text-ink-secondary bg-surface border border-border-subtle px-3.5 py-2 rounded-full"
                        >
                            Página {currentPage}
                        </span>

                        <button
                            type="button"
                            onClick={() => handlePageChange(nextPage)}
                            disabled={!nextPage}
                            className="fk-btn-secondary px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <span>Siguiente</span>
                            <FiChevronRight size={16} aria-hidden="true" />
                        </button>
                    </nav>
                </div>
            )}
        </main>
    );
};

export default QuestionsPage;

