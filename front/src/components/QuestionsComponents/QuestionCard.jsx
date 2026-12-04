import PropType from 'prop-types';
import { Link } from 'react-router-dom';

export const QuestionCard = ({ question }) => {
    const authorName =
        question.profile_name && question.profile_lastname
            ? `${question.profile_name} ${question.profile_lastname}`
            : question.profile_username ||
              question.usernameOfRegister ||
              question.email?.split('@')[0] ||
              'Usuario';

    return (
        <article className="group flex flex-col bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-sm hover:border-zinc-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
            <Link to={`/question/${question.question_id}`} className="flex flex-col h-full">
                {/* Cabecera de la tarjeta: Badge de Tecnología y Fecha */}
                <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-[#829821]/15 text-[#a3bd2b] border border-[#829821]/30 uppercase tracking-wider">
                        #{question.technology || 'General'}
                    </span>
                    <time className="text-xs text-zinc-400 font-medium">
                        {new Date(question.created_at).toLocaleDateString()}
                    </time>
                </div>

                {/* Título de la pregunta */}
                <h3 className="text-base sm:text-lg font-bold text-zinc-50 group-hover:text-[#829821] transition-colors leading-snug line-clamp-2">
                    {question.question_title}
                </h3>

                {/* Descripción */}
                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 mt-2 leading-relaxed flex-grow">
                    {question.question_description || 'Sin descripción adicional.'}
                </p>

                {/* Pie de tarjeta */}
                <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between gap-2 text-xs text-zinc-400">
                    <div className="flex items-center gap-2 min-w-0">
                        {question.avatar ? (
                            <img
                                loading="lazy"
                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${question.avatar}`}
                                alt={authorName}
                                className="w-6 h-6 rounded-full object-cover border border-zinc-700 shrink-0"
                            />
                        ) : (
                            <div className="w-6 h-6 rounded-full bg-zinc-800/70 border border-zinc-700 text-zinc-200 font-bold flex items-center justify-center text-[11px] shrink-0">
                                {authorName[0]?.toUpperCase() || '👤'}
                            </div>
                        )}
                        <span className="font-semibold text-zinc-300 truncate">
                            {authorName}
                        </span>
                    </div>
                    <span className="text-[#829821] font-bold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 shrink-0">
                        Ver respuestas <span>→</span>
                    </span>
                </div>
            </Link>
        </article>
    );
};

QuestionCard.propTypes = {
    question: PropType.object.isRequired,
};
