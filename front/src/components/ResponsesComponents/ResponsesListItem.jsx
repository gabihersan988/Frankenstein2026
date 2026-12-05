import PropType from 'prop-types';
import moment from 'moment';
import { Link } from 'react-router-dom';
import AddVoteForm from '../../forms/VoteForms/AddVoteForm';
import { insertResponseVoteService } from '../../services/responsesService';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';

const ResponsesListItem = ({ response, addResponseVote }) => {
    const { user, token } = useContext(AuthContext);
    const [avatarError, setAvatarError] = useState(false);

    const authorName =
        response.profile_name && response.profile_lastname
            ? `${response.profile_name} ${response.profile_lastname}`
            : response.profile_username ||
              response.usernameOfRegister ||
              'Usuario';

    const hasAvatar = Boolean(response.avatar) && !avatarError;

    return (
        <li className="fk-card p-5 sm:p-6 min-w-0">
            {/* Cabecera de la respuesta: autor / fecha y votos */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-border-subtle min-w-0">
                <Link
                    to={response.register_id ? `/profilepublic/${response.register_id}` : '/community'}
                    className="flex items-center gap-3 min-h-[44px] lg:min-h-0 -my-1 lg:my-0 group min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    {hasAvatar ? (
                        <img
                            loading="lazy"
                            src={`${import.meta.env.VITE_BASE_URL}/uploads/${response.avatar}`}
                            alt={authorName}
                            onError={() => setAvatarError(true)}
                            className="w-9 h-9 rounded-full object-cover border border-border-subtle shrink-0"
                        />
                    ) : (
                        <div
                            aria-hidden="true"
                            className="w-9 h-9 rounded-full bg-elevated text-ink-primary font-bold flex items-center justify-center text-sm uppercase border border-border-subtle shrink-0"
                        >
                            {authorName[0] || 'U'}
                        </div>
                    )}
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-ink-primary group-hover:text-brand-text group-active:text-brand-text transition-colors truncate">
                            {authorName}
                        </div>
                        <time dateTime={response.created_at} className="text-xs text-ink-muted block">
                            {moment(response.created_at).format('DD/MM/YYYY [a las] HH:mm')}
                        </time>
                    </div>
                </Link>

                {/* Widget de Votación */}
                <div className="flex items-center bg-elevated px-3 py-1.5 rounded-xl border border-border-subtle self-start sm:self-auto shrink-0">
                    <AddVoteForm
                        insertResponseVotesService={insertResponseVoteService}
                        addResponseVote={addResponseVote}
                        votes={response.votes}
                        response_id={response.response_id}
                        user={user}
                        token={token}
                    />
                </div>
            </div>

            {/* Texto de la respuesta */}
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed whitespace-pre-line break-words min-w-0">
                {response.response_text}
            </p>
        </li>
    );
};

ResponsesListItem.propTypes = {
    response: PropType.object.isRequired,
    addResponseVote: PropType.func,
};

export default ResponsesListItem;
