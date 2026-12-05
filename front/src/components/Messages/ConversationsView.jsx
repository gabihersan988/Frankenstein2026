import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getConversationsService } from '../../services/messageService';
import { ChatModal } from './ChatModal';
import Loading from '../loading';
import { formatMessagePreview } from '../../utils/chatStickers';
import {
    FiAlertTriangle,
    FiLock,
    FiMessageSquare,
    FiUser,
} from 'react-icons/fi';

export const ConversationsView = () => {
    const { token, user } = useContext(AuthContext);
    const isAuthenticated = Boolean(user && token);
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [failedAvatars, setFailedAvatars] = useState({});

    const loadConversations = useCallback(async () => {
        if (!token || !user) {
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            setError('');
            const data = await getConversationsService({ token });
            setConversations(data || []);
        } catch (err) {
            setError(err.message || 'Error al cargar mensajes');
        } finally {
            setLoading(false);
        }
    }, [token, user]);

    useEffect(() => {
        loadConversations();
    }, [loadConversations]);

    if (!isAuthenticated) {
        return (
            <div className="fk-card p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mx-auto mb-3">
                    <FiLock size={20} aria-hidden="true" />
                </div>
                <p className="text-sm text-ink-secondary">
                    Inicia sesión para ver tus mensajes y conversaciones.
                </p>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <Loading label="Cargando conversaciones..." />
            </div>
        );
    }

    if (error) {
        return (
            <div
                role="alert"
                className="fk-card p-6 border-status-danger/30 text-center max-w-lg mx-auto"
            >
                <div className="w-11 h-11 rounded-2xl bg-status-danger/10 border border-status-danger/30 text-status-danger flex items-center justify-center mx-auto mb-3">
                    <FiAlertTriangle size={20} aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-ink-primary mb-4">{error}</p>
                <button
                    type="button"
                    onClick={loadConversations}
                    className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {conversations.length === 0 ? (
                <div className="fk-card text-center py-14 sm:py-16 px-6 sm:px-8">
                    <div className="w-16 h-16 bg-elevated border border-border-subtle text-ink-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <FiMessageSquare size={28} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink-primary mb-1">
                        Sin conversaciones todavía
                    </h3>
                    <p className="text-sm text-ink-secondary max-w-sm mx-auto">
                        Conecta con otros miembros de Frankenstein, síguelos y envíales un mensaje directo para iniciar una conversación.
                    </p>
                </div>
            ) : (
                <div className="fk-card divide-y divide-border-subtle overflow-hidden">
                    {conversations.map((c) => {
                        const displayName =
                            c.profile_name && c.profile_lastname
                                ? `${c.profile_name} ${c.profile_lastname}`
                                : c.usernameOfRegister || c.email?.split('@')[0] || 'Usuario';
                        const isLastFromMe = Number(c.last_sender_id) === Number(user.register_id);
                        const showAvatarImg = Boolean(c.avatar) && !failedAvatars[c.register_id];
                        const unreadLabel =
                            c.unread_count > 0
                                ? `, ${c.unread_count} mensajes sin leer`
                                : '';

                        return (
                            <button
                                key={c.register_id}
                                type="button"
                                onClick={() => setSelectedUser(c)}
                                aria-label={`Abrir conversación con ${displayName}${unreadLabel}`}
                                className="w-full min-h-[44px] flex items-center justify-between p-4 text-left hover:bg-elevated/60 transition-colors gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                            >
                                <div className="flex items-center gap-3.5 min-w-0 flex-grow">
                                    <div className="relative shrink-0">
                                        {showAvatarImg ? (
                                            <img
                                                loading="lazy"
                                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${c.avatar}`}
                                                alt={displayName}
                                                onError={() =>
                                                    setFailedAvatars((prev) => ({
                                                        ...prev,
                                                        [c.register_id]: true,
                                                    }))
                                                }
                                                className="w-12 h-12 rounded-full object-cover border border-border-subtle bg-elevated"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-elevated border border-border-subtle text-ink-secondary font-bold flex items-center justify-center text-base">
                                                {displayName[0]?.toUpperCase() || (
                                                    <FiUser size={18} aria-hidden="true" />
                                                )}
                                            </div>
                                        )}
                                        {c.unread_count > 0 && (
                                            <span className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 px-1 bg-status-danger text-white rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums">
                                                {c.unread_count}
                                            </span>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-grow">
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <h4 className="text-sm font-bold text-ink-primary truncate">
                                                {displayName}
                                            </h4>
                                            <span className="text-[11px] text-ink-muted shrink-0 tabular-nums">
                                                {new Date(c.last_message_date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-xs text-ink-secondary truncate">
                                            {isLastFromMe && (
                                                <span className="text-brand-text font-semibold">Tú: </span>
                                            )}
                                            {formatMessagePreview(c.message_text)}
                                        </p>
                                    </div>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="fk-btn-secondary !px-3 !py-1.5 !text-xs shrink-0 pointer-events-none"
                                >
                                    <FiMessageSquare size={14} />
                                    <span>Chatear</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}

            {isAuthenticated && selectedUser && (
                <ChatModal
                    isOpen={Boolean(selectedUser)}
                    onClose={() => {
                        setSelectedUser(null);
                        loadConversations();
                    }}
                    targetUser={selectedUser}
                />
            )}
        </div>
    );
};
