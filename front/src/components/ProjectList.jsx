import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ProjectPost } from './ProjectPost';

//recibe una prop, un array de objetos
export const ProjectList = ({ projects = [], removeProject }) => {
    if (!projects || projects.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-zinc-900 rounded-2xl shadow-lg border border-zinc-800 text-center max-w-md mx-auto my-12">
                <span className="text-5xl mb-3">📁</span>
                <h3 className="text-lg font-bold text-zinc-50 mb-1">No hay proyectos disponibles</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mb-6">Sé el primero en compartir tu trabajo con la comunidad.</p>
                <Link
                    to="/crear"
                    className="px-5 py-2.5 bg-[#829821] hover:bg-[#72851d] text-white font-semibold rounded-xl text-sm shadow transition-colors"
                >
                    + Publicar nuevo proyecto
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <ProjectPost
                    key={project.project_id}
                    project={project}
                    removeProject={removeProject}
                />
            ))}
        </div>
    );
};

ProjectList.propTypes = {
    projects: PropTypes.array,
    removeProject: PropTypes.func,
};
