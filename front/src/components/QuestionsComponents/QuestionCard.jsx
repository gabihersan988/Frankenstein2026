import PropType from 'prop-types';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTag } from 'react-icons/fi';

export const QuestionCard = ({ question }) => {
    const [avatarError, setAvatarError] = useState(false);

    const authorName =
        question.profile_name && question.profile_lastname
            ? `${question.profile_name} ${question.profile_lastname}`
            : question.profile_username ||
              question.usernameOfRegister ||
              question.email?.split('@')[0] ||
              'Usuario';

    const formattedDate = question.created_at
        ? new Date(question.created_at).toLocaleDateString()
        : '';

    const hasAvatar = Boolean(question.avatar) && !avatarError;

    return (
        <article className="fk-card-interactive group flex flex-col p-5 sm:p-6 motion-safe:hover:-translate-y-1 transition-all duration-300 h-full min-w-0">
            <Link
                to={`/question/${question.question_id}`}
                className="flex flex-col h-full min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus active:opacity-90"
            >
                {/* Cabecera de la tarjeta: Badge de Tecnología y Fecha */}
                <div className="flex items-center justify-between gap-2 mb-3 min-w-0">
                    <span className="fk-badge-neutral uppercase tracking-wider truncate max-w-[65%]">
                        <FiTag size={11} aria-hidden="true" className="shrink-0" />
                        <span className="truncate">{question.technology || 'General'}</span>
                    </span>
                    {formattedDate && (
                        <time
                            dateTime={question.created_at}
                            className="text-xs text-ink-muted font-medium shrink-0"
                        >
                            {formattedDate}
                        </time>
                    )}
                </div>

                {/* Título de la pregunta */}
                <h3 className="text-base sm:text-lg font-bold text-ink-primary group-hover:text-brand-text transition-colors leading-snug line-clamp-2 break-words">
                    {question.question_title}
                </h3>

                {/* Descripción */}
                <p className="text-xs sm:text-sm text-ink-secondary line-clamp-3 mt-2 leading-relaxed flex-grow break-words">
                    {question.question_description || 'Sin descripción adicional.'}
                </p>

                {/* Pie de tarjeta */}
                <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between gap-3 text-xs text-ink-muted min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                        {hasAvatar ? (
                            <img
                                loading="lazy"
                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${question.avatar}`}
                                alt={authorName}
                                onError={() => setAvatarError(true)}
                                className="w-6 h-6 rounded-full object-cover border border-border-subtle shrink-0"
                            />
                        ) : (
                            <div
                                aria-hidden="true"
                                className="w-6 h-6 rounded-full bg-elevated border border-border-subtle text-ink-primary font-bold flex items-center justify-center text-[11px] uppercase shrink-0"
                            >
                                {authorName[0] || 'U'}
                            </div>
                        )}
                        <span className="font-semibold text-ink-secondary truncate">
                            {authorName}
                        </span>
                    </div>
                    <span className="text-brand-text font-bold motion-safe:group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 shrink-0">
                        <span>Ver respuestas</span>
                        <FiArrowRight size={14} aria-hidden="true" />
                    </span>
                </div>
            </Link>
        </article>
    );
};

QuestionCard.propTypes = {
    question: PropType.object.isRequired,
};
