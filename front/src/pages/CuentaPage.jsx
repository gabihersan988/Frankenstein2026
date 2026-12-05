import { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProfile } from '../hooks/profilehook/useProfile';
import { Profile } from '../components/ProfileComponents/Profile';
import { AuthContext } from '../context/AuthContext';
import { ProjectPost } from '../components/ProjectPost';
import { QuestionCard } from '../components/QuestionsComponents/QuestionCard';
import { ConnectionsList } from '../components/Social/ConnectionsList';
import { ConversationsView } from '../components/Messages/ConversationsView';
import useProjects from '../hooks/useProjects';
import useQuestions from '../hooks/QuestionsHook/useQuestions';
import Loading from '../components/loading';
import {
    FiAlertTriangle,
    FiFolder,
    FiHelpCircle,
    FiMail,
    FiMessageSquare,
    FiPlus,
    FiUsers,
} from 'react-icons/fi';

export const CuentaPage = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'questions'

    const { profile, loading: profileLoading, error: profileError, updateProfile } = useProfile(id);
    const { projects = [], loading: projectsLoading, removeProject } = useProjects();
    const { questions = [], loading: questionsLoading } = useQuestions();

    if (profileLoading) {
        return (
            <div className="flex-grow flex items-center justify-center py-24">
                <Loading />
            </div>
        );
    }

    if (profileError) {
        const isOwnProfile = user && Number(user.register_id) === Number(id);
        return (
            <main className="px-4 my-16">
                <div className="fk-card max-w-md mx-auto p-8 text-center">
                    <FiAlertTriangle
                        size={36}
                        aria-hidden="true"
                        className="mx-auto mb-2 text-status-warning shrink-0"
                    />
                    <h2 className="text-lg font-bold text-ink-primary mb-1">
                        {isOwnProfile ? 'Aún no tienes perfil' : 'Perfil no encontrado'}
                    </h2>
                    <p className="text-sm text-ink-secondary mb-6">
                        {isOwnProfile
                            ? 'Completa tu perfil para empezar a publicar proyectos y conectar con la comunidad.'
                            : profileError}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {isOwnProfile && (
                            <Link
                                to="/newprofile"
                                className="fk-btn-primary"
                            >
                                Crear mi perfil
                            </Link>
                        )}
                        <Link
                            to="/"
                            className="fk-btn-secondary"
                        >
                            Volver al Inicio
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    // Filtramos proyectos del usuario
    const targetUserId = profile?.register_id ? Number(profile.register_id) : Number(id);
    const userProjects = (projects || []).filter(
        (project) => Number(project.register_id) === targetUserId
    );

    // Filtramos preguntas del usuario
    const userQuestions = (questions || []).filter(
        (question) => Number(question.user_id) === targetUserId
    );

    const isOwner = user && Number(user.register_id) === targetUserId;

    return (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            {/* Tarjeta de perfil Hero */}
            <Profile profile={profile} updateProfile={updateProfile} />

            {/* Pestañas de contenido del usuario */}
            <div
                role="tablist"
                aria-label="Secciones de la cuenta"
                className="flex items-center gap-2 sm:gap-3 border-b border-border-subtle mb-6 overflow-x-auto"
            >
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'projects'}
                    onClick={() => setActiveTab('projects')}
                    className={`pb-3 px-2 min-h-[44px] text-sm font-bold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-t-lg ${
                        activeTab === 'projects'
                            ? 'border-brand-solid text-brand-text'
                            : 'border-transparent text-ink-secondary hover:text-ink-primary'
                    }`}
                >
                    <FiFolder size={16} aria-hidden="true" className="shrink-0" />
                    <span>Proyectos</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-elevated border border-border-subtle text-ink-secondary">
                        {userProjects.length}
                    </span>
                </button>

                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'questions'}
                    onClick={() => setActiveTab('questions')}
                    className={`pb-3 px-2 min-h-[44px] text-sm font-bold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-t-lg ${
                        activeTab === 'questions'
                            ? 'border-brand-solid text-brand-text'
                            : 'border-transparent text-ink-secondary hover:text-ink-primary'
                    }`}
                >
                    <FiMessageSquare size={16} aria-hidden="true" className="shrink-0" />
                    <span>Preguntas</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-elevated border border-border-subtle text-ink-secondary">
                        {userQuestions.length}
                    </span>
                </button>

                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'connections'}
                    onClick={() => setActiveTab('connections')}
                    className={`pb-3 px-2 min-h-[44px] text-sm font-bold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-t-lg ${
                        activeTab === 'connections'
                            ? 'border-brand-solid text-brand-text'
                            : 'border-transparent text-ink-secondary hover:text-ink-primary'
                    }`}
                >
                    <FiUsers size={16} aria-hidden="true" className="shrink-0" />
                    <span>Conexiones</span>
                </button>

                {isOwner && (
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'messages'}
                        onClick={() => setActiveTab('messages')}
                        className={`pb-3 px-2 min-h-[44px] text-sm font-bold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-t-lg ${
                            activeTab === 'messages'
                                ? 'border-brand-solid text-brand-text'
                                : 'border-transparent text-ink-secondary hover:text-ink-primary'
                        }`}
                    >
                        <FiMail size={16} aria-hidden="true" className="shrink-0" />
                        <span>Chat</span>
                    </button>
                )}
            </div>

            {/* Contenido de la pestaña activa */}
            {activeTab === 'projects' && (
                <div>
                    {projectsLoading && userProjects.length === 0 ? (
                        <div className="py-12 flex justify-center">
                            <Loading />
                        </div>
                    ) : userProjects.length === 0 ? (
                        <div className="fk-card text-center py-16 p-8">
                            <div className="w-16 h-16 bg-elevated border border-border-subtle rounded-full flex items-center justify-center mx-auto mb-4 text-ink-muted">
                                <FiFolder size={28} aria-hidden="true" className="shrink-0" />
                            </div>
                            <h3 className="text-lg font-semibold text-ink-primary mb-1">
                                Sin proyectos publicados todavía
                            </h3>
                            <p className="text-sm text-ink-secondary mb-6 max-w-sm mx-auto">
                                {isOwner
                                    ? 'Aún no has compartido ningún proyecto con la comunidad. ¡Sube tu primera creación!'
                                    : 'Este usuario aún no ha publicado ningún proyecto en su portafolio.'}
                            </p>
                            {isOwner && (
                                <Link
                                    to="/crear"
                                    className="fk-btn-primary"
                                >
                                    <FiPlus size={16} aria-hidden="true" className="shrink-0" />
                                    <span>Publicar Proyecto</span>
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {userProjects.map((project) => (
                                <div key={project.project_id}>
                                    <ProjectPost
                                        project={project}
                                        removeProject={removeProject}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'questions' && (
                <div>
                    {questionsLoading && userQuestions.length === 0 ? (
                        <div className="py-12 flex justify-center">
                            <Loading />
                        </div>
                    ) : userQuestions.length === 0 ? (
                        <div className="fk-card text-center py-16 p-8">
                            <div className="w-16 h-16 bg-elevated border border-border-subtle rounded-full flex items-center justify-center mx-auto mb-4 text-ink-muted">
                                <FiHelpCircle size={28} aria-hidden="true" className="shrink-0" />
                            </div>
                            <h3 className="text-lg font-semibold text-ink-primary mb-1">
                                Sin preguntas formuladas
                            </h3>
                            <p className="text-sm text-ink-secondary mb-6 max-w-sm mx-auto">
                                {isOwner
                                    ? '¿Tienes alguna duda sobre código o arquitectura? Pregúntale a la comunidad.'
                                    : 'Este usuario no tiene preguntas activas.'}
                            </p>
                            {isOwner && (
                                <Link
                                    to="/questions/newquestion"
                                    className="fk-btn-primary"
                                >
                                    <FiPlus size={16} aria-hidden="true" className="shrink-0" />
                                    <span>Formular Pregunta</span>
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            {userQuestions.map((question) => (
                                <QuestionCard
                                    key={question.question_id}
                                    question={question}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'connections' && (
                <div>
                    <ConnectionsList userId={targetUserId} />
                </div>
            )}

            {activeTab === 'messages' && isOwner && (
                <div>
                    <ConversationsView />
                </div>
            )}
        </main>
    );
};

