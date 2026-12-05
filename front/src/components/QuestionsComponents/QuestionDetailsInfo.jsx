import PropType from 'prop-types';
import moment from 'moment';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiTag } from 'react-icons/fi';

const QuestionDetailsInfo = ({
    question_title,
    question_technology,
    question_description,
    created_at,
    user_id,
    author_name,
    author_avatar,
}) => {
    const [avatarError, setAvatarError] = useState(false);
    const hasAvatar = Boolean(author_avatar) && !avatarError;

    return (
        <article className="fk-card p-5 sm:p-8 min-w-0">
            {/* Botón de retroceso y metadatos */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-border-subtle min-w-0">
                <Link
                    to="/questions"
                    className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 -my-2 lg:my-0 text-xs sm:text-sm font-semibold text-ink-secondary hover:text-ink-primary active:text-ink-primary transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiArrowLeft size={14} aria-hidden="true" />
                    <span>Volver al listado de preguntas</span>
                </Link>

                <div className="flex flex-wrap items-center gap-2 min-w-0">
                    {question_technology && (
                        <span className="fk-badge-neutral truncate max-w-full">
                            <FiTag size={11} aria-hidden="true" className="shrink-0" />
                            <span className="truncate">{question_technology}</span>
                        </span>
                    )}
                    <time dateTime={created_at} className="text-xs text-ink-muted shrink-0">
                        {moment(created_at).format('DD/MM/YYYY [a las] HH:mm')}
                    </time>
                </div>
            </div>

            {/* Título de la consulta */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight mb-3 break-words">
                {question_title}
            </h1>

            {/* Autor de la consulta */}
            {author_name && (
                <div className="flex items-center gap-2.5 mb-5 min-w-0">
                    <Link
                        to={user_id ? `/profilepublic/${user_id}` : '/community'}
                        className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-0 -my-1.5 lg:my-0 group min-w-0 max-w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        {hasAvatar ? (
                            <img
                                loading="lazy"
                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${author_avatar}`}
                                alt={author_name}
                                onError={() => setAvatarError(true)}
                                className="w-7 h-7 rounded-full object-cover border border-border-subtle shrink-0"
                            />
                        ) : (
                            <div
                                aria-hidden="true"
                                className="w-7 h-7 rounded-full bg-elevated text-ink-primary font-bold flex items-center justify-center text-xs uppercase border border-border-subtle shrink-0"
                            >
                                {author_name[0] || 'U'}
                            </div>
                        )}
                        <span className="text-xs sm:text-sm font-semibold text-ink-secondary group-hover:text-brand-text group-active:text-brand-text transition-colors truncate">
                            Preguntado por {author_name}
                        </span>
                    </Link>
                </div>
            )}

            {/* Descripción detallada */}
            <div className="text-ink-secondary text-sm sm:text-base leading-relaxed whitespace-pre-line break-words bg-elevated rounded-xl p-4 sm:p-5 border border-border-subtle min-w-0">
                {question_description}
            </div>
        </article>
    );
};

QuestionDetailsInfo.propTypes = {
    question_title: PropType.string.isRequired,
    question_technology: PropType.string,
    question_description: PropType.string.isRequired,
    created_at: PropType.string.isRequired,
    user_id: PropType.number,
    author_name: PropType.string,
    author_avatar: PropType.string,
};

export default QuestionDetailsInfo;
