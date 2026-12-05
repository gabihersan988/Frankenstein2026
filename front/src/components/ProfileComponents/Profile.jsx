import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FollowButton } from '../Social/FollowButton';
import { getFollowStatusService } from '../../services/socialService';
import { ChatModal } from '../Messages/ChatModal';
import {
    FiArrowRight,
    FiBookOpen,
    FiBriefcase,
    FiCalendar,
    FiCheckCircle,
    FiClock,
    FiEdit2,
    FiMessageSquare,
    FiStar,
    FiUser,
    FiUsers,
} from 'react-icons/fi';

export const Profile = ({ profile = {}, updateProfile }) => {
    void updateProfile;
    const { user, token } = useContext(AuthContext);

    const {
        profile_name,
        profile_lastname,
        profile_username,
        birthdate,
        avatar,
        profile_role,
        register_id,
        company_name,
        is_company_validated,
    } = profile;

    const targetUserId = register_id || profile?.register_id;
    const isAuthenticated = Boolean(user && token);
    const isOwner = Boolean(user && targetUserId && Number(user.register_id) === Number(targetUserId));
    const canCompleteOwnProfile = Boolean(
        user && (!targetUserId || Number(user.register_id) === Number(targetUserId))
    );
    const [chatOpen, setChatOpen] = useState(false);
    const [avatarError, setAvatarError] = useState(false);

    const [followStats, setFollowStats] = useState({
        followersCount: 0,
        followingCount: 0,
        friendsCount: 0,
        isFollowing: false,
        isFollower: false,
        isMutual: false,
    });

    useEffect(() => {
        setAvatarError(false);
    }, [avatar]);

    useEffect(() => {
        if (!targetUserId) return;
        let isMounted = true;
        const fetchStats = async () => {
            try {
                const data = await getFollowStatusService({ userId: targetUserId, token });
                if (isMounted) {
                    setFollowStats(data);
                }
            } catch {
                // Silently ignore
            }
        };
        fetchStats();
        return () => {
            isMounted = false;
        };
    }, [targetUserId, token]);

    if (!profile || profile.profile_name == null) {
        if (!canCompleteOwnProfile) {
            return (
                <section
                    aria-label="Perfil en construcción"
                    className="fk-card flex flex-col items-center justify-center p-8 sm:p-12 text-center max-w-lg mx-auto my-8"
                >
                    <div className="w-14 h-14 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mb-4">
                        <FiUser size={26} aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold text-ink-primary mb-2">
                        Perfil en construcción
                    </h2>
                    <p className="text-sm text-ink-secondary max-w-sm">
                        Este usuario aún no ha completado la información pública de su perfil.
                    </p>
                </section>
            );
        }

        return (
            <section
                aria-label="Perfil incompleto"
                className="fk-card flex flex-col items-center justify-center p-8 sm:p-12 text-center max-w-lg mx-auto my-8"
            >
                <div className="w-14 h-14 rounded-2xl bg-brand-tint border border-brand-tint-border text-brand-text flex items-center justify-center mb-4">
                    <FiUser size={26} aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink-primary mb-2">
                    Aún no has completado tu perfil
                </h2>
                <p className="text-sm text-ink-secondary mb-6 max-w-sm">
                    Configura tu nombre, rol profesional y avatar para que la comunidad de Frankenstein pueda conocer tu trabajo.
                </p>
                <Link
                    to="/newprofile"
                    className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <span>Completar mi perfil</span>
                    <FiArrowRight size={16} aria-hidden="true" />
                </Link>
            </section>
        );
    }

    // Rol formateado y estilo
    const roleLabels = {
        student: {
            label: 'Estudiante',
            Icon: FiBookOpen,
            color: 'bg-status-info/10 text-status-info border-status-info/30',
        },
        expert: {
            label: 'Experto',
            Icon: FiStar,
            color: 'bg-status-warning/10 text-status-warning border-status-warning/30',
        },
        company: {
            label: 'Empresa',
            Icon: FiBriefcase,
            color: 'bg-status-success/10 text-status-success border-status-success/30',
        },
    };

    const roleInfo = roleLabels[profile_role] || {
        label: profile_role || 'Miembro',
        Icon: FiUser,
        color: 'bg-elevated text-ink-secondary border-border-subtle',
    };
    const RoleIcon = roleInfo.Icon;

    return (
        <section
            aria-label="Información del perfil"
            className="fk-card w-full overflow-hidden mb-8"
        >
            {/* Banner superior decorativo */}
            <div className="h-32 sm:h-40 bg-elevated relative border-b border-border-subtle overflow-hidden">
                <div
                    className="absolute inset-0 bg-gradient-to-br from-brand-tint via-transparent to-brand-tint"
                    aria-hidden="true"
                />
                <div
                    className="absolute inset-0 opacity-35 bg-[radial-gradient(var(--brand-mark)_1px,transparent_1px)] [background-size:16px_16px]"
                    aria-hidden="true"
                />
            </div>

            {/* Contenido principal del perfil */}
            <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 sm:-mt-20 mb-5 gap-4">
                    {/* Avatar */}
                    <div className="relative inline-block self-center sm:self-auto shrink-0">
                        {avatar && !avatarError ? (
                            <img
                                loading="lazy"
                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${avatar}`}
                                alt={`${profile_name} ${profile_lastname || ''}`.trim()}
                                onError={() => setAvatarError(true)}
                                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-surface shadow-md bg-surface"
                            />
                        ) : (
                            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-elevated flex items-center justify-center text-4xl sm:text-5xl font-bold text-ink-secondary border-4 border-surface shadow-md">
                                {profile_name?.[0]?.toUpperCase() || (
                                    <FiUser size={40} aria-hidden="true" />
                                )}
                            </div>
                        )}
                    </div>

                    {/* Botones de acción */}
                    <div className="self-center sm:self-auto flex items-center gap-2.5 flex-wrap justify-center sm:justify-end">
                        {isOwner ? (
                            <Link
                                to="/profileupdate"
                                state={{ profile }}
                                className="fk-btn-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                <FiEdit2 size={16} aria-hidden="true" />
                                <span>Modificar Perfil</span>
                            </Link>
                        ) : (
                            <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
                                {followStats.isMutual && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-status-success/10 text-status-success text-xs font-bold border border-status-success/30">
                                        <FiUsers size={14} aria-hidden="true" />
                                        <span>Amigos</span>
                                    </span>
                                )}
                                {!followStats.isMutual && followStats.isFollower && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-status-info/10 text-status-info text-xs font-semibold border border-status-info/30">
                                        Te sigue
                                    </span>
                                )}
                                {isAuthenticated && (
                                    <button
                                        type="button"
                                        onClick={() => setChatOpen(true)}
                                        className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                    >
                                        <FiMessageSquare size={16} aria-hidden="true" />
                                        <span>Enviar Mensaje</span>
                                    </button>
                                )}
                                <FollowButton
                                    targetUserId={targetUserId}
                                    initialStatus={followStats}
                                    onStatusChange={(updated) => setFollowStats((prev) => ({ ...prev, ...updated }))}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {isAuthenticated && !isOwner && chatOpen && (
                    <ChatModal
                        isOpen={chatOpen}
                        onClose={() => setChatOpen(false)}
                        targetUser={profile}
                    />
                )}

                {/* Nombre y username */}
                <div className="min-w-0 space-y-1 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 min-w-0">
                        <h1 className="text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight min-w-0 break-words">
                            {profile_name} {profile_lastname}
                        </h1>

                        <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${roleInfo.color} self-center sm:self-auto shrink-0`}
                        >
                            <RoleIcon size={13} aria-hidden="true" />
                            <span>{roleInfo.label}</span>
                        </span>
                    </div>

                    <p className="text-sm font-medium text-brand-text break-words">
                        @{profile_username || 'usuario'}
                    </p>
                </div>

                {/* Contadores sociales (Seguidores, Siguiendo, Amigos) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 mt-4 pt-4 border-t border-border-subtle text-xs sm:text-sm justify-center sm:justify-start">
                    <div className="flex items-center gap-1.5">
                        <span className="font-bold text-ink-primary tabular-nums">{followStats.followersCount}</span>
                        <span className="text-ink-secondary">seguidores</span>
                    </div>
                    <span className="text-border-strong" aria-hidden="true">•</span>
                    <div className="flex items-center gap-1.5">
                        <span className="font-bold text-ink-primary tabular-nums">{followStats.followingCount}</span>
                        <span className="text-ink-secondary">siguiendo</span>
                    </div>
                    <span className="text-border-strong" aria-hidden="true">•</span>
                    <div className="flex items-center gap-1.5">
                        <span className="font-bold text-ink-primary tabular-nums">{followStats.friendsCount}</span>
                        <span className="text-ink-secondary">amigos</span>
                    </div>
                </div>

                {/* Chips de metadatos del perfil */}
                {(birthdate || company_name) && (
                    <div className="flex flex-wrap items-center gap-3 pt-4 mt-4 border-t border-border-subtle text-xs sm:text-sm text-ink-secondary justify-center sm:justify-start">
                        {birthdate && (
                            <div className="flex items-center gap-1.5 bg-elevated px-3 py-1.5 rounded-lg border border-border-subtle">
                                <FiCalendar size={14} className="text-ink-secondary shrink-0" aria-hidden="true" />
                                <span>
                                    {new Date(birthdate).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                </span>
                            </div>
                        )}

                        {company_name && (
                            <div className="flex flex-wrap items-center gap-1.5 bg-elevated px-3 py-1.5 rounded-lg border border-border-subtle min-w-0 max-w-full">
                                <FiBriefcase size={14} className="text-ink-secondary shrink-0" aria-hidden="true" />
                                <span className="font-medium text-ink-primary break-words min-w-0">{company_name}</span>
                                {profile_role === 'company' && (
                                    is_company_validated ? (
                                        <span className="inline-flex items-center gap-1 text-status-success font-semibold text-xs ml-1">
                                            <FiCheckCircle size={13} aria-hidden="true" />
                                            <span>Validada</span>
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-status-warning font-semibold text-xs ml-1">
                                            <FiClock size={13} aria-hidden="true" />
                                            <span>Pendiente de validación</span>
                                        </span>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

Profile.propTypes = {
    profile: PropTypes.object,
    updateProfile: PropTypes.func,
};
