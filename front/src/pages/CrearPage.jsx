import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import useProjects from '../hooks/useProjects';
import { NewProject2 } from '../components/NewProject';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiFolderPlus } from 'react-icons/fi';

export const Crear = () => {
    const { user } = useContext(AuthContext);
    const { addProject } = useProjects();

    return (
        <div className="flex-grow">
            {user ? (
                <NewProject2 addProject={addProject} />
            ) : (
                <main className="px-4 my-16">
                    <div className="fk-card max-w-md mx-auto p-8 text-center">
                        <FiFolderPlus
                            size={36}
                            aria-hidden="true"
                            className="mx-auto mb-3 text-brand-text shrink-0"
                        />
                        <h2 className="text-xl font-bold text-ink-primary mb-2">
                            Publica tu nuevo proyecto
                        </h2>
                        <p className="text-sm text-ink-secondary mb-6">
                            Inicia sesión para subir capturas, descripciones y compartir tus creaciones con toda la comunidad.
                        </p>
                        <Link
                            to="/login"
                            className="fk-btn-primary"
                        >
                            <span>Iniciar Sesión</span>
                            <FiArrowRight size={16} aria-hidden="true" className="shrink-0" />
                        </Link>
                    </div>
                </main>
            )}
        </div>
    );
};

