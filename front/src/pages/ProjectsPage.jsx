import { ErrorMessage } from '../components/ErrorMessage';
import Loading from '../components/loading';
import { ProjectList } from '../components/ProjectList';
import useProjects from '../hooks/useProjects';
import { Link } from 'react-router-dom';
import { FiFolder, FiPlus } from 'react-icons/fi';

export const ProjectsPage = () => {
    const { projects, loading, error, removeProject } = useProjects();

    if (loading) {
        return (
            <div className="flex-grow flex items-center justify-center min-h-[50vh]">
                <Loading label="Cargando proyectos..." />
            </div>
        );
    }
    if (error) return <ErrorMessage message={error} />;

    return (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            {/* Cabecera de proyectos */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-border-subtle">
                <div className="min-w-0">
                    <span className="fk-badge-brand mb-2.5">
                        <FiFolder size={13} aria-hidden="true" />
                        <span>Portafolio de la Comunidad</span>
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight">
                        Explorar Proyectos
                    </h1>
                    <p className="text-sm text-ink-secondary mt-1 max-w-2xl leading-relaxed">
                        Descubre creaciones, diseños y aplicaciones desarrolladas por la comunidad.
                    </p>
                </div>
                <Link
                    to="/crear"
                    className="fk-btn-primary shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiPlus size={16} aria-hidden="true" />
                    <span>Publicar Proyecto</span>
                </Link>
            </div>

            <ProjectList projects={projects} removeProject={removeProject} />
        </main>
    );
};
