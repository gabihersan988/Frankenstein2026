import { ErrorMessage } from '../components/ErrorMessage';
import Loading from '../components/loading';
import useProjects from '../hooks/useProjects';
import useQuestions from '../hooks/QuestionsHook/useQuestions.js';
import { ProjectPost } from '../components/ProjectPost.jsx';
import { QuestionCard } from '../components/QuestionsComponents/QuestionCard.jsx';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { FiArrowRight, FiZap, FiFolder } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';

export const HomePage = () => {
    const { projects, loading, error } = useProjects();
    const { questions } = useQuestions();
    const { user } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="flex-grow flex items-center justify-center min-h-[50vh]">
                <Loading label="Cargando comunidad Frankenstein..." />
            </div>
        );
    }
    if (error) return <ErrorMessage message={error} />;

    return (
        <main className="flex-grow flex flex-col">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-surface py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-border-subtle transition-colors">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(var(--brand-mark)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
                />
                <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
                    <span className="fk-badge-brand tracking-wider uppercase">
                        <FiZap size={13} aria-hidden="true" />
                        <span>Crear · Conectar · Colaborar</span>
                    </span>

                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-ink-primary leading-tight">
                        Construye proyectos reales y conecta con{' '}
                        <span className="text-brand-text">talento técnico</span>
                    </h1>

                    <p className="text-sm sm:text-lg text-ink-secondary max-w-2xl mx-auto leading-relaxed">
                        Presenta tus proyectos, descubre iniciativas de otros desarrolladores y diseñadores, y resuelve dudas técnicas junto a la comunidad.
                    </p>

                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 pt-2">
                        <Link
                            to="/projects"
                            className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            Explorar Proyectos
                        </Link>
                        {user ? (
                            <Link
                                to="/crear"
                                className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                + Publicar Proyecto
                            </Link>
                        ) : (
                            <Link
                                to="/register"
                                className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                Unirme Gratis
                            </Link>
                        )}
                        <Link
                            to="/community"
                            className="fk-btn-ghost focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <span>Explorar Comunidad</span>
                            <FiArrowRight size={16} aria-hidden="true" className="shrink-0" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Proyectos Recientes */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-border-subtle">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight">
                            Proyectos Recientes
                        </h2>
                        <p className="text-sm text-ink-secondary mt-1">
                            Las últimas creaciones publicadas por nuestros miembros.
                        </p>
                    </div>
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-text hover:underline whitespace-nowrap self-start sm:self-auto rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <span>Ver todos ({projects?.length || 0})</span>
                        <FiArrowRight size={15} aria-hidden="true" className="shrink-0" />
                    </Link>
                </div>

                {projects && projects.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.slice(0, 6).map((project) => (
                            <ProjectPost key={project.project_id} project={project} />
                        ))}
                    </div>
                ) : (
                    <div className="fk-card text-center py-12 p-8 max-w-md mx-auto">
                        <FiFolder
                            size={32}
                            aria-hidden="true"
                            className="mx-auto mb-3 text-brand-text"
                        />
                        <h3 className="text-lg font-bold text-ink-primary mb-1">
                            Aún no hay proyectos
                        </h3>
                        <p className="text-xs sm:text-sm text-ink-secondary mb-6">
                            Sé el primero en compartir tu trabajo con la comunidad.
                        </p>
                        <Link
                            to="/crear"
                            className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            + Publicar proyecto
                        </Link>
                    </div>
                )}
            </section>

            {/* Preguntas de la Comunidad */}
            <section className="bg-elevated border-t border-border-subtle py-12 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-border-subtle">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight">
                                Preguntas y Discusiones
                            </h2>
                            <p className="text-sm text-ink-secondary mt-1">
                                Dudas técnicas y debates abiertos por la comunidad.
                            </p>
                        </div>
                        <Link
                            to="/questions"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-text hover:underline whitespace-nowrap self-start sm:self-auto rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <span>Ver foro de dudas</span>
                            <FiArrowRight size={15} aria-hidden="true" className="shrink-0" />
                        </Link>
                    </div>

                    {questions && questions.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {questions.slice(0, 4).map((question) => (
                                <QuestionCard key={question.question_id} question={question} />
                            ))}
                        </div>
                    ) : (
                        <div className="fk-card p-8 text-center text-sm text-ink-secondary">
                            No hay preguntas registradas todavía.
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};
