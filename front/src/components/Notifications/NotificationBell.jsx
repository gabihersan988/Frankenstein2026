import { useState, useEffect, useRef, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import {
    getNotificationsService,
    markNotificationsReadService,
} from '../../services/notificationService';
import { ChatModal } from '../Messages/ChatModal';
import { formatMessagePreview } from '../../utils/chatStickers';
import { FiBell, FiMessageSquare, FiUserPlus } from 'react-icons/fi';

export const NotificationBell = () => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [chatTarget, setChatTarget] = useState(null);
    const dropdownRef = useRef(null);
    const bellButtonRef = useRef(null);

    const loadNotifications = useCallback(async () => {
        if (!token || !user) return;
        try {
            const data = await getNotificationsService({ token });
            setNotifications(data?.notifications || []);
            setUnreadCount(data?.unreadCount || 0);
        } catch {
            // Silencioso en polling
        }
    }, [token, user]);

    useEffect(() => {
        if (!token || !user) {
            setNotifications([]);
            setUnreadCount(0);
            return;
        }
        loadNotifications();
        const interval = setInterval(loadNotifications, 10000);
        return () => clearInterval(interval);
    }, [token, user, loadNotifications]);

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                bellButtonRef.current?.focus();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    if (!user) return null;

    const handleMarkAllRead = async () => {
        try {
            await markNotificationsReadService({ token, type: 'all' });
            await loadNotifications();
        } catch {
            // Ignorar error puntual
        }
    };

    const handleNotificationClick = async (notif) => {
        setIsOpen(false);
        if (notif.type === 'message') {
            setChatTarget(notif.actor);
            return;
        }
        if (notif.type === 'follow') {
            if (notif.unread && notif.follow_id) {
                try {
                    await markNotificationsReadService({
                        token,
                        type: 'follow',
                        followId: notif.follow_id,
                    });
                    loadNotifications();
                } catch {
                    // Ignorar error puntual
                }
            }
            navigate(`/profilepublic/${notif.actor.register_id}`);
        }
    };

    const getActorName = (actor) => {
        if (actor?.profile_name && actor?.profile_lastname) {
            return `${actor.profile_name} ${actor.profile_lastname}`;
        }
        return actor?.usernameOfRegister || actor?.email?.split('@')[0] || 'Usuario';
    };

    return (
        <>
            <div className="relative" ref={dropdownRef}>
                <button
                    ref={bellButtonRef}
                    type="button"
                    onClick={() => {
                        setIsOpen((prev) => !prev);
                        if (!isOpen) loadNotifications();
                    }}
                    className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] lg:min-w-[36px] lg:min-h-[36px] rounded-xl text-ink-secondary hover:text-ink-primary hover:bg-elevated active:bg-canvas transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-label="Notificaciones"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    title="Notificaciones"
                >
                    <FiBell size={20} aria-hidden="true" className="shrink-0" />
                    {unreadCount > 0 && (
                        <span className="absolute top-0.5 right-0.5 lg:-top-0.5 lg:-right-0.5 min-w-[18px] h-[18px] px-1 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                    )}
                </button>

                {isOpen && (
                    <div
                        role="region"
                        aria-label="Panel de notificaciones"
                        className="fk-dropdown absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] z-50 animate-fadeIn"
                    >
                        <div className="px-4 py-3 bg-elevated text-ink-primary flex items-center justify-between border-b border-border-subtle">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold">Notificaciones</span>
                                {unreadCount > 0 && (
                                    <span className="px-2 py-0.5 bg-rose-600 text-white text-[10px] font-bold rounded-full">
                                        {unreadCount}
                                    </span>
                                )}
                            </div>
                            {unreadCount > 0 && (
                                <button
                                    type="button"
                                    onClick={handleMarkAllRead}
                                    className="text-xs text-brand-text hover:underline font-semibold px-2 py-1 min-h-[32px] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                >
                                    Marcar todo leído
                                </button>
                            )}
                        </div>

                        <div className="max-h-96 overflow-y-auto divide-y divide-border-subtle">
                            {notifications.length === 0 ? (
                                <div className="p-8 text-center">
                                    <FiBell
                                        size={28}
                                        className="mx-auto mb-2 text-ink-muted shrink-0"
                                        aria-hidden="true"
                                    />
                                    <p className="text-sm font-semibold text-ink-primary">
                                        No tienes notificaciones
                                    </p>
                                    <p className="text-xs text-ink-muted mt-1">
                                        Te avisaremos cuando alguien te escriba o empiece a seguirte.
                                    </p>
                                </div>
                            ) : (
                                notifications.map((n) => {
                                    const actorName = getActorName(n.actor);
                                    const preview =
                                        n.type === 'message'
                                            ? formatMessagePreview(n.text)
                                            : n.text;

                                    return (
                                        <button
                                            key={n.id}
                                            type="button"
                                            onClick={() => handleNotificationClick(n)}
                                            className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus ${n.unread
                                                ? 'bg-brand-tint hover:bg-elevated'
                                                : 'bg-surface hover:bg-elevated'
                                                }`}
                                        >
                                            <div className="relative shrink-0">
                                                {n.actor?.avatar ? (
                                                    <img
                                                        src={`${import.meta.env.VITE_BASE_URL}/uploads/${n.actor.avatar}`}
                                                        alt={actorName}
                                                        className="w-10 h-10 rounded-full object-cover border border-border-subtle"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-full bg-elevated border border-border-subtle text-ink-primary font-bold flex items-center justify-center text-sm">
                                                        {actorName[0]?.toUpperCase() || 'U'}
                                                    </div>
                                                )}
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute -bottom-1 -right-1 bg-surface border border-border-subtle text-brand-text rounded-full p-1 shadow-sm"
                                                >
                                                    {n.type === 'message' ? (
                                                        <FiMessageSquare size={10} />
                                                    ) : (
                                                        <FiUserPlus size={10} />
                                                    )}
                                                </span>
                                            </div>

                                            <div className="min-w-0 flex-grow">
                                                <div className="flex items-center justify-between gap-2">
                                                    <p
                                                        className={`text-xs truncate ${n.unread
                                                            ? 'font-bold text-ink-primary'
                                                            : 'font-semibold text-ink-secondary'
                                                            }`}
                                                    >
                                                        {actorName}
                                                    </p>
                                                    <time className="text-[11px] text-ink-muted shrink-0">
                                                        {new Date(n.created_at).toLocaleDateString()}
                                                    </time>
                                                </div>
                                                <p className="text-xs text-ink-secondary truncate mt-0.5">
                                                    {preview}
                                                </p>
                                                {n.type === 'message' && n.unread_messages > 1 && (
                                                    <span className="inline-block mt-1 text-[11px] font-semibold text-brand-text">
                                                        {n.unread_messages} mensajes sin leer
                                                    </span>
                                                )}
                                            </div>

                                            {n.unread && (
                                                <span
                                                    aria-label="No leída"
                                                    className="w-2 h-2 rounded-full bg-brand-solid shrink-0 mt-2"
                                                />
                                            )}
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>
                )}
            </div>

            {chatTarget && (
                <ChatModal
                    isOpen={Boolean(chatTarget)}
                    onClose={() => {
                        setChatTarget(null);
                        loadNotifications();
                    }}
                    targetUser={chatTarget}
                />
            )}
        </>
    );
};
