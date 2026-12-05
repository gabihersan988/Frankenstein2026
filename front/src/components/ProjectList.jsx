import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiFolder, FiPlus } from 'react-icons/fi';
import { ProjectPost } from './ProjectPost';

//recibe una prop, un array de objetos
export const ProjectList = ({ projects = [], removeProject }) => {
    if (!Array.isArray(projects) || projects.length === 0) {
        return (
            <section
                aria-label="Sin proyectos disponibles"
                className="fk-card flex flex-col items-center justify-center p-8 sm:p-12 text-center max-w-md mx-auto my-12"
            >
                <div className="w-14 h-14 rounded-2xl bg-brand-subtle text-brand-ink border border-border-subtle flex items-center justify-center mb-4">
                    <FiFolder size={26} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-ink-primary mb-1.5">
                    No hay proyectos disponibles
                </h2>
                <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
                    Sé el primero en compartir tu trabajo con la comunidad.
                </p>
                <Link
                    to="/crear"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiPlus size={16} aria-hidden="true" />
                    <span>Publicar nuevo proyecto</span>
                </Link>
            </section>
        );
    }

    return (
        <section
            aria-label="Catálogo de proyectos"
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
            {projects.map((project) => (
                <ProjectPost
                    key={project.project_id}
                    project={project}
                    removeProject={removeProject}
                />
            ))}
        </section>
    );
};

ProjectList.propTypes = {
    projects: PropTypes.array,
    removeProject: PropTypes.func,
};
