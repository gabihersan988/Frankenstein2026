import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProfile } from '../hooks/profilehook/useProfile';
import { Profile } from '../components/ProfileComponents/Profile';
import { ProjectPost } from '../components/ProjectPost';
import { QuestionCard } from '../components/QuestionsComponents/QuestionCard';
import { ConnectionsList } from '../components/Social/ConnectionsList';
import useProjects from '../hooks/useProjects';
import useQuestions from '../hooks/QuestionsHook/useQuestions';
import Loading from '../components/loading';
import {
    FiAlertTriangle,
    FiFolder,
    FiMessageSquare,
    FiUsers,
} from 'react-icons/fi';

export const ProfilePublic = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('projects');
    const tabRefs = useRef([]);

    const { profile, loading: profileLoading, error: profileError } = useProfile(id);
    const { projects = [], loading: projectsLoading } = useProjects();
    const { questions = [], loading: questionsLoading } = useQuestions();

    if (profileLoading) {
        return (
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex items-center justify-center">
                <Loading label="Cargando perfil..." />
            </main>
        );
    }

    if (profileError) {
        return (
            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex items-center justify-center">
                <section
                    aria-label="Perfil no disponible"
                    className="fk-card max-w-md w-full p-8 text-center"
                >
                    <div className="w-12 h-12 rounded-2xl bg-status-danger/10 border border-status-danger/30 text-status-danger flex items-center justify-center mx-auto mb-3">
                        <FiAlertTriangle size={22} aria-hidden="true" />
                    </div>
                    <h1 className="text-lg font-bold text-ink-primary mb-1">
                        Perfil no disponible
                    </h1>
                    <p className="text-sm text-ink-secondary">{profileError}</p>
                </section>
            </main>
        );
    }

    const targetUserId = profile?.register_id ? Number(profile.register_id) : Number(id);
    const userProjects = (projects || []).filter(
        (project) => Number(project.register_id) === targetUserId
    );
    const userQuestions = (questions || []).filter(
        (question) => Number(question.user_id) === targetUserId
    );

    const tabs = [
        { id: 'projects', label: 'Proyectos', icon: FiFolder, count: userProjects.length },
        { id: 'questions', label: 'Preguntas', icon: FiMessageSquare, count: userQuestions.length },
        { id: 'connections', label: 'Conexiones', icon: FiUsers },
    ];

    const handleTabKeyDown = (e, index) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
            e.preventDefault();
            setActiveTab(tabs[nextIndex].id);
            tabRefs.current[nextIndex]?.focus();
        }
    };

    return (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <Profile profile={profile} />

            <div
                role="tablist"
                aria-label="Contenido del perfil"
                className="flex items-center gap-2 sm:gap-3 border-b border-border-subtle mb-6 overflow-x-auto"
            >
                {tabs.map((tab, index) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            ref={(el) => {
                                tabRefs.current[index] = el;
                            }}
                            type="button"
                            id={`tab-${tab.id}`}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`panel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => setActiveTab(tab.id)}
                            onKeyDown={(e) => handleTabKeyDown(e, index)}
                            className={`min-h-[44px] py-2.5 px-3 text-sm font-bold flex items-center gap-1.5 sm:gap-2 border-b-2 transition-colors whitespace-nowrap shrink-0 rounded-t-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus ${
                                isActive
                                    ? 'border-brand-solid text-brand-text'
                                    : 'border-transparent text-ink-secondary hover:text-ink-primary'
                            }`}
                        >
                            <Icon size={16} aria-hidden="true" />
                            <span>{tab.label}</span>
                            {typeof tab.count === 'number' && (
                                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-elevated border border-border-subtle text-ink-secondary tabular-nums">
                                    {tab.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {activeTab === 'projects' && (
                <div
                    id="panel-projects"
                    role="tabpanel"
                    aria-labelledby="tab-projects"
                >
                    {projectsLoading && userProjects.length === 0 ? (
                        <div className="py-12 flex justify-center">
                            <Loading label="Cargando proyectos..." />
                        </div>
                    ) : userProjects.length === 0 ? (
                        <div className="fk-card text-center py-14 sm:py-16 px-6 sm:px-8">
                            <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-3">
                                <FiFolder size={22} aria-hidden="true" />
                            </div>
                            <p className="text-sm text-ink-secondary">
                                Este usuario aún no ha compartido proyectos.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {userProjects.map((project) => (
                                <div key={project.project_id}>
                                    <ProjectPost project={project} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'questions' && (
                <div
                    id="panel-questions"
                    role="tabpanel"
                    aria-labelledby="tab-questions"
                >
                    {questionsLoading && userQuestions.length === 0 ? (
                        <div className="py-12 flex justify-center">
                            <Loading label="Cargando preguntas..." />
                        </div>
                    ) : userQuestions.length === 0 ? (
                        <div className="fk-card text-center py-14 sm:py-16 px-6 sm:px-8">
                            <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-3">
                                <FiMessageSquare size={22} aria-hidden="true" />
                            </div>
                            <p className="text-sm text-ink-secondary">
                                Este usuario no tiene preguntas en la comunidad.
                            </p>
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
                <div
                    id="panel-connections"
                    role="tabpanel"
                    aria-labelledby="tab-connections"
                >
                    <ConnectionsList userId={targetUserId} />
                </div>
            )}
        </main>
    );
};

