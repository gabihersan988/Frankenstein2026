import { useState, useEffect, useContext, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { getUserConnectionsService } from '../../services/socialService';
import { FollowButton } from './FollowButton';
import { ChatModal } from '../Messages/ChatModal';
import { ConversationsView } from '../Messages/ConversationsView';
import { CommunityDirectory } from './CommunityDirectory';
import Loading from '../loading';
import {
    FiAlertTriangle,
    FiArrowRight,
    FiGlobe,
    FiMessageSquare,
    FiSearch,
    FiUser,
    FiUserCheck,
    FiUsers,
} from 'react-icons/fi';

export const ConnectionsList = ({ userId }) => {
    const { user, token } = useContext(AuthContext);
    const isAuthenticated = Boolean(user && token);
    const isOwner = Boolean(user && Number(user.register_id) === Number(userId));
    const [subTab, setSubTab] = useState('friends'); // 'friends' | 'followers' | 'following' | 'messages' | 'discover'
    const [connections, setConnections] = useState({
        friends: [],
        followers: [],
        following: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedChatUser, setSelectedChatUser] = useState(null);
    const [failedAvatars, setFailedAvatars] = useState({});
    const subTabRefs = useRef([]);

    const loadConnections = useCallback(async (isInitial = false) => {
        try {
            if (isInitial) setLoading(true);
            setError('');
            const data = await getUserConnectionsService(userId);
            setConnections({
                friends: data.friends || [],
                followers: data.followers || [],
                following: data.following || [],
            });
        } catch (err) {
            setError(err.message || 'Error al cargar conexiones');
        } finally {
            if (isInitial) setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        if (userId) {
            loadConnections(true);
        }
    }, [userId, loadConnections]);

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <Loading label="Cargando conexiones..." />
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
                <p className="text-sm font-semibold text-ink-primary">{error}</p>
            </div>
        );
    }

    const currentList = connections[subTab] || [];

    const roleBadges = {
        student: { label: 'Estudiante', color: 'bg-status-info/10 text-status-info border-status-info/30' },
        expert: { label: 'Experto', color: 'bg-status-warning/10 text-status-warning border-status-warning/30' },
        company: { label: 'Empresa', color: 'bg-status-success/10 text-status-success border-status-success/30' },
    };

    const subTabs = [
        {
            id: 'friends',
            label: 'Amigos',
            count: connections.friends.length,
            Icon: FiUserCheck,
        },
        {
            id: 'followers',
            label: 'Seguidores',
            count: connections.followers.length,
            Icon: FiUsers,
        },
        {
            id: 'following',
            label: 'Siguiendo',
            count: connections.following.length,
            Icon: FiSearch,
        },
        ...(isOwner
            ? [
                  {
                      id: 'messages',
                      label: 'Mensajes Directos',
                      Icon: FiMessageSquare,
                  },
              ]
            : []),
        {
            id: 'discover',
            label: 'Descubrir Personas',
            Icon: FiGlobe,
        },
    ];

    const handleSubTabKeyDown = (event, index) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') {
            nextIndex = (index + 1) % subTabs.length;
        } else if (event.key === 'ArrowLeft') {
            nextIndex = (index - 1 + subTabs.length) % subTabs.length;
        } else if (event.key === 'Home') {
            nextIndex = 0;
        } else if (event.key === 'End') {
            nextIndex = subTabs.length - 1;
        }

        if (nextIndex !== null) {
            event.preventDefault();
            setSubTab(subTabs[nextIndex].id);
            subTabRefs.current[nextIndex]?.focus();
        }
    };

    const emptyCopy = {
        friends: {
            Icon: FiUserCheck,
            title: isOwner ? 'Aún no tienes amigos mutuos' : 'Sin amigos mutuos todavía',
            description: isOwner
                ? 'Los amigos son personas que se siguen mutuamente. ¡Explora perfiles y crea conexiones!'
                : 'Este usuario aún no tiene conexiones mutuas en Frankenstein.',
        },
        followers: {
            Icon: FiUsers,
            title: 'Sin seguidores todavía',
            description: isOwner
                ? 'Comparte tus proyectos y responde preguntas para que otros miembros te sigan.'
                : 'Este usuario aún no tiene seguidores en la comunidad.',
        },
        following: {
            Icon: FiSearch,
            title: isOwner ? 'No estás siguiendo a nadie' : 'No sigue a nadie todavía',
            description: isOwner
                ? 'Descubre el trabajo de otros estudiantes, expertos y empresas en Frankenstein.'
                : 'Este usuario aún no sigue a otros miembros de la comunidad.',
        },
    };

    const activeEmpty = emptyCopy[subTab] || emptyCopy.friends;
    const EmptyIcon = activeEmpty.Icon;

    return (
        <div className="space-y-6">
            {/* Sub-pestañas: Amigos, Seguidores, Siguiendo, Mensajes, Descubrir Personas */}
            <div
                role="tablist"
                aria-label="Secciones de conexiones"
                className="flex flex-wrap items-center gap-2 p-1.5 bg-elevated border border-border-subtle rounded-2xl"
            >
                {subTabs.map((tab, index) => {
                    const isActive = subTab === tab.id;
                    const TabIcon = tab.Icon;

                    return (
                        <button
                            key={tab.id}
                            ref={(el) => {
                                subTabRefs.current[index] = el;
                            }}
                            id={`subtab-${tab.id}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`subpanel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => setSubTab(tab.id)}
                            onKeyDown={(e) => handleSubTabKeyDown(e, index)}
                            className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl border transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                                isActive
                                    ? 'bg-surface text-brand-text border-border-subtle shadow-sm'
                                    : 'border-transparent text-ink-secondary hover:text-ink-primary'
                            }`}
                        >
                            <TabIcon size={15} aria-hidden="true" className="shrink-0" />
                            <span>{tab.label}</span>
                            {typeof tab.count === 'number' && (
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-elevated border border-border-subtle text-ink-secondary tabular-nums">
                                    {tab.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Vista de Mensajes Directos */}
            {subTab === 'messages' && isOwner && (
                <div
                    id="subpanel-messages"
                    role="tabpanel"
                    aria-labelledby="subtab-messages"
                >
                    <ConversationsView />
                </div>
            )}

            {/* Vista de Descubrir Miembros */}
            {subTab === 'discover' && (
                <div
                    id="subpanel-discover"
                    role="tabpanel"
                    aria-labelledby="subtab-discover"
                >
                    <CommunityDirectory />
                </div>
            )}

            {/* Listado de conexiones (Amigos, Seguidores, Siguiendo) */}
            {subTab !== 'messages' && subTab !== 'discover' && (
                <div
                    id={`subpanel-${subTab}`}
                    role="tabpanel"
                    aria-labelledby={`subtab-${subTab}`}
                >
                    {currentList.length === 0 ? (
                        <div className="fk-card text-center py-14 sm:py-16 px-6 sm:px-8">
                            <div className="w-16 h-16 bg-elevated border border-border-subtle text-ink-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <EmptyIcon size={28} aria-hidden="true" />
                            </div>
                            <h3 className="text-lg font-semibold text-ink-primary mb-1">
                                {activeEmpty.title}
                            </h3>
                            <p className="text-sm text-ink-secondary max-w-sm mx-auto mb-5">
                                {activeEmpty.description}
                            </p>
                            <button
                                type="button"
                                onClick={() => setSubTab('discover')}
                                className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                <FiGlobe size={16} aria-hidden="true" />
                                <span>Explorar Personas de la Comunidad</span>
                                <FiArrowRight size={16} aria-hidden="true" />
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {currentList.map((c) => {
                                const displayName =
                                    c.profile_name && c.profile_lastname
                                        ? `${c.profile_name} ${c.profile_lastname}`
                                        : c.usernameOfRegister || c.email?.split('@')[0] || 'Usuario';
                                const username = c.profile_username || c.usernameOfRegister || 'usuario';
                                const badge = roleBadges[c.profile_role] || {
                                    label: c.profile_role || 'Miembro',
                                    color: 'bg-elevated text-ink-secondary border-border-subtle',
                                };
                                const showAvatarImg = Boolean(c.avatar) && !failedAvatars[c.register_id];

                                return (
                                    <div
                                        key={c.register_id}
                                        className="fk-card flex flex-col justify-between p-4 hover:border-border-strong transition-colors gap-4"
                                    >
                                        <Link
                                            to={`/profilepublic/${c.register_id}`}
                                            className="flex items-center gap-3 min-w-0 flex-grow group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                        >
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
                                                    className="w-12 h-12 rounded-full object-cover border border-border-subtle bg-elevated shrink-0"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-full bg-elevated border border-border-subtle text-ink-secondary font-bold flex items-center justify-center text-base shrink-0">
                                                    {displayName[0]?.toUpperCase() || (
                                                        <FiUser size={18} aria-hidden="true" />
                                                    )}
                                                </div>
                                            )}

                                            <div className="min-w-0">
                                                <h4 className="text-sm font-bold text-ink-primary group-hover:text-brand-text truncate transition-colors">
                                                    {displayName}
                                                </h4>
                                                <p className="text-xs text-ink-secondary truncate">
                                                    @{username}
                                                </p>
                                                <span
                                                    className={`inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold rounded-full border ${badge.color}`}
                                                >
                                                    {badge.label}
                                                </span>
                                            </div>
                                        </Link>

                                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border-subtle justify-end">
                                            {isAuthenticated && (
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedChatUser(c)}
                                                    className="fk-btn-secondary !px-3 !py-1.5 !text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                                    title="Enviar mensaje directo"
                                                >
                                                    <FiMessageSquare size={14} aria-hidden="true" />
                                                    <span>Mensaje</span>
                                                </button>
                                            )}
                                            <FollowButton
                                                targetUserId={c.register_id}
                                                size="small"
                                                onStatusChange={() => {
                                                    loadConnections(false);
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {isAuthenticated && selectedChatUser && (
                <ChatModal
                    isOpen={Boolean(selectedChatUser)}
                    onClose={() => setSelectedChatUser(null)}
                    targetUser={selectedChatUser}
                />
            )}
        </div>
    );
};

ConnectionsList.propTypes = {
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
