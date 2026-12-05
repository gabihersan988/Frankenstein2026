import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiEdit2 } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import { useContext, useState } from 'react';
import { LikeButton } from './Likes/LikeButton';

export const ProjectPost = ({ project }) => {
    const { user } = useContext(AuthContext);
    const [imgError, setImgError] = useState(false);

    const isOwner = user && Number(user.register_id) === Number(project.register_id);
    const authorName = project.usernameOfRegister || project.email?.split('@')[0] || 'Usuario';
    const hasPhoto = Boolean(project.project_photo) && !imgError;
    const formattedDate = project.created_at
        ? new Date(project.created_at).toLocaleDateString()
        : '';

    return (
        <article className="fk-card-interactive group relative flex flex-col overflow-hidden motion-safe:hover:-translate-y-1 transition-all duration-300 h-full">
            {/* Botón de Like flotante sobre la portada */}
            <div className="absolute top-3 right-3 z-30">
                <LikeButton
                    projectId={project.project_id}
                    initialLikesCount={project.likes_count}
                    size="small"
                />
            </div>

            {/* Imagen del proyecto con relación 16:9 */}
            <Link
                to={`/project/${project.project_id}`}
                aria-label={`Ver proyecto ${project.project_title}`}
                className="relative w-full aspect-video overflow-hidden bg-elevated flex items-center justify-center block border-b border-border-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
            >
                {hasPhoto ? (
                    <>
                        <img
                            src={`${import.meta.env.VITE_BASE_URL}/uploads/${project.project_photo}`}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                        />
                        <img
                            loading="lazy"
                            src={`${import.meta.env.VITE_BASE_URL}/uploads/${project.project_photo}`}
                            alt={project.project_title}
                            onError={() => setImgError(true)}
                            className="relative z-10 w-full h-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-500"
                        />
                    </>
                ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center bg-elevated p-6">
                        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(var(--brand-mark)_1px,transparent_1px)] [background-size:16px_16px]" />
                        <img
                            src="/franki-icono.png"
                            alt=""
                            aria-hidden="true"
                            className="relative z-10 w-11 h-11 object-contain opacity-90 mb-2"
                        />
                        <span className="relative z-10 text-xs font-medium text-ink-muted">
                            Proyecto sin portada
                        </span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 z-20">
                    <span className="inline-flex items-center gap-1 text-brand-on text-xs font-semibold bg-brand-solid px-3 py-1 rounded-full shadow">
                        <span>Ver proyecto</span>
                        <FiArrowRight size={12} aria-hidden="true" className="shrink-0" />
                    </span>
                </div>
            </Link>

            {/* Información del proyecto */}
            <div className="p-5 flex flex-col flex-grow min-w-0">
                <Link
                    to={`/project/${project.project_id}`}
                    className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <h2 className="text-base sm:text-lg font-bold text-ink-primary group-hover:text-brand-text transition-colors line-clamp-1 break-words">
                        {project.project_title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary line-clamp-2 leading-relaxed break-words">
                        {project.project_description || 'Sin descripción disponible.'}
                    </p>
                </Link>

                <div className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between gap-2 text-xs text-ink-muted">
                    <div className="flex items-center gap-2 min-w-0">
                        <div
                            aria-hidden="true"
                            className="w-6 h-6 rounded-full bg-elevated border border-border-subtle text-ink-primary font-bold flex items-center justify-center text-[10px] uppercase shrink-0"
                        >
                            {authorName[0]}
                        </div>
                        <Link
                            to={`/profilepublic/${project.register_id}`}
                            className="inline-flex items-center min-h-[44px] lg:min-h-0 -my-2 lg:my-0 font-medium text-ink-secondary hover:text-brand-text active:text-brand-text transition-colors truncate max-w-[140px] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            {authorName}
                        </Link>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        {formattedDate && (
                            <time dateTime={project.created_at}>{formattedDate}</time>
                        )}
                        {isOwner && (
                            <Link
                                to={`/updateproject/${project.project_id}`}
                                aria-label="Editar mi proyecto"
                                title="Editar mi proyecto"
                                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] lg:min-w-[28px] lg:min-h-[28px] -my-2 -mr-1.5 lg:my-0 lg:mr-0 text-status-warning hover:text-ink-primary hover:bg-elevated rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                <FiEdit2 size={14} aria-hidden="true" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
};

ProjectPost.propTypes = {
    project: PropTypes.object.isRequired,
};
