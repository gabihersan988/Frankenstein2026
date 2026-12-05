import { ErrorMessage } from '../components/ErrorMessage';
import Loading from '../components/loading';
import { Link, useParams, useNavigate } from 'react-router-dom';
import useProject from '../hooks/useProject';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { deleteProjectService } from '../services';
import { toast } from 'react-hot-toast';
import { LikeButton } from '../components/Likes/LikeButton';
import {
    FiArrowLeft,
    FiEdit2,
    FiExternalLink,
    FiLink,
    FiTrash2,
} from 'react-icons/fi';

export const ProjectPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { project, loading, error } = useProject(id);
    const { user, token } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="flex-grow flex items-center justify-center min-h-[50vh]">
                <Loading label="Cargando proyecto..." />
            </div>
        );
    }

    if (error) return <ErrorMessage message={error} />;
    if (!project) return null;

    const handleDelete = async () => {
        if (
            !window.confirm(
                '¿Seguro que deseas eliminar este proyecto? Esta acción no se puede deshacer.'
            )
        ) {
            return;
        }
        try {
            await deleteProjectService({ id: project.project_id, token });
            toast.success('Proyecto eliminado con éxito');
            navigate('/projects');
        } catch (err) {
            toast.error(err.message || 'Error al eliminar el proyecto');
        }
    };

    const authorName =
        project.usernameOfRegister || project.email?.split('@')[0] || 'Usuario';

    return (
        <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-4xl mx-auto">
                {/* Botón Volver */}
                <div className="mb-6">
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-brand-text transition-colors rounded-lg py-1.5 px-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiArrowLeft size={16} aria-hidden="true" className="shrink-0" />
                        <span>Volver a Proyectos</span>
                    </Link>
                </div>

                <article className="fk-card overflow-hidden">
                    {/* Contenedor de Imagen de Portada con Relación de Aspecto Segura (16:9) */}
                    <div className="relative w-full aspect-video max-h-[500px] bg-elevated flex items-center justify-center overflow-hidden border-b border-border-subtle">
                        {project.project_photo ? (
                            <>
                                <img
                                    src={`${import.meta.env.VITE_BASE_URL}/uploads/${project.project_photo}`}
                                    alt=""
                                    aria-hidden="true"
                                    className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-25 scale-110 pointer-events-none"
                                />
                                <img
                                    className="relative z-10 max-h-full max-w-full object-contain"
                                    src={`${import.meta.env.VITE_BASE_URL}/uploads/${project.project_photo}`}
                                    alt={project.project_title}
                                />
                            </>
                        ) : (
                            <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-elevated via-surface to-elevated p-12">
                                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(var(--brand-mark)_1px,transparent_1px)] [background-size:16px_16px]" />
                                <img
                                    src="/franki-icono.png"
                                    alt=""
                                    aria-hidden="true"
                                    className="relative z-10 w-16 h-16 object-contain opacity-85 mb-3"
                                />
                                <p className="relative z-10 text-sm font-medium text-ink-secondary">
                                    Proyecto sin imagen de portada
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Información del proyecto */}
                    <div className="p-6 sm:p-8">
                        {/* Cabecera del Proyecto: Título + Acciones */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-border-subtle">
                            <div className="space-y-2 min-w-0">
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight break-words">
                                    {project.project_title}
                                </h1>
                                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-ink-secondary">
                                    <span>Por</span>
                                    <Link
                                        to={`/profilepublic/${project.register_id}`}
                                        className="font-semibold text-ink-primary hover:text-brand-text underline decoration-brand-tint-border hover:decoration-brand-solid rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                    >
                                        {authorName}
                                    </Link>
                                    <span aria-hidden="true">•</span>
                                    <time>
                                        {new Date(project.created_at).toLocaleDateString(
                                            'es-ES',
                                            {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                            }
                                        )}
                                    </time>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start">
                                <LikeButton
                                    projectId={project.project_id}
                                    initialLikesCount={project.likes_count}
                                    size="large"
                                    showLabel={true}
                                />
                                {project.project_url && (
                                    <a
                                        href={
                                            project.project_url.startsWith('http')
                                                ? project.project_url
                                                : `https://${project.project_url}`
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fk-btn-primary"
                                    >
                                        <FiLink size={16} aria-hidden="true" className="shrink-0" />
                                        <span>Visitar Proyecto</span>
                                        <FiExternalLink
                                            size={14}
                                            aria-hidden="true"
                                            className="shrink-0 opacity-75"
                                        />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Descripción del proyecto */}
                        <div className="py-6 space-y-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                                Descripción
                            </h2>
                            <div className="fk-surface text-ink-primary leading-relaxed whitespace-pre-line text-sm sm:text-base p-5">
                                {project.project_description || 'Sin descripción detallada.'}
                            </div>
                        </div>

                        {/* Botones de acción del propietario */}
                        {user && Number(user.register_id) === Number(project.register_id) && (
                            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-border-subtle">
                                <Link
                                    to={`/updateproject/${project.project_id}`}
                                    className="fk-btn-secondary"
                                >
                                    <FiEdit2 size={14} aria-hidden="true" className="shrink-0" />
                                    <span>Editar proyecto</span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="fk-btn-danger cursor-pointer"
                                >
                                    <FiTrash2 size={14} aria-hidden="true" className="shrink-0" />
                                    <span>Eliminar</span>
                                </button>
                            </div>
                        )}
                    </div>
                </article>
            </div>
        </main>
    );
};
