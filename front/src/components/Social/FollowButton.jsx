import { useState, useContext, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { FiUserPlus, FiUserCheck, FiUsers, FiUserMinus } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { toggleFollowService, getFollowStatusService } from '../../services/socialService';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const FollowButton = ({
    targetUserId,
    initialStatus = null,
    onStatusChange = null,
    size = 'normal',
}) => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [status, setStatus] = useState(
        initialStatus || {
            isFollowing: false,
            isFollower: false,
            isMutual: false,
            followersCount: 0,
            followingCount: 0,
        }
    );
    const [loading, setLoading] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const isSubmittingRef = useRef(false);

    const isOwnProfile = user && Number(user.register_id) === Number(targetUserId);

    useEffect(() => {
        if (!targetUserId || isOwnProfile) return;

        let isMounted = true;
        const fetchStatus = async () => {
            try {
                const data = await getFollowStatusService({ userId: targetUserId, token });
                if (isMounted) {
                    setStatus(data);
                }
            } catch {
                // Silently ignore status fetch error
            }
        };

        fetchStatus();
        return () => {
            isMounted = false;
        };
    }, [targetUserId, token, isOwnProfile]);

    if (isOwnProfile) {
        return null; // No mostrar botón de seguirse a uno mismo
    }

    const handleToggleFollow = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isSubmittingRef.current) return;

        if (!user || !token) {
            toast('Inicia sesión para seguir a otros usuarios', { icon: '🔒' });
            navigate('/login');
            return;
        }

        isSubmittingRef.current = true;
        try {
            setLoading(true);
            const result = await toggleFollowService({ userId: targetUserId, token });
            setStatus((prev) => {
                const next = {
                    ...prev,
                    isFollowing: result.isFollowing,
                    isMutual: result.isMutual,
                    followersCount: result.followersCount,
                };
                if (onStatusChange) onStatusChange(next);
                return next;
            });

            if (result.isFollowing) {
                if (result.isMutual) {
                    toast.success('¡Ahora sois amigos mutuos! 🤝');
                } else {
                    toast.success('Ahora sigues a este usuario');
                }
            } else {
                toast('Has dejado de seguir a este usuario', { icon: '👋' });
            }
        } catch (err) {
            toast.error(err.message || 'Error al actualizar seguimiento');
        } finally {
            isSubmittingRef.current = false;
            setLoading(false);
        }
    };

    const isSmall = size === 'small';
    const iconSize = isSmall ? 13 : 15;

    const sizeClasses = isSmall
        ? 'px-3 py-1.5 text-xs min-h-[44px] min-w-[44px]'
        : 'px-4 py-2 text-sm min-h-[44px] min-w-[44px]';

    const baseClasses =
        'inline-flex items-center justify-center gap-1.5 font-semibold rounded-xl border transition-colors duration-200 shadow-sm select-none whitespace-nowrap active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled-text disabled:border-border-subtle disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus';

    if (status.isFollowing) {
        const followingLabel = isHovered
            ? 'Dejar de seguir'
            : status.isMutual
            ? 'Amigos'
            : 'Siguiendo';

        return (
            <button
                type="button"
                onClick={handleToggleFollow}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                disabled={loading}
                aria-pressed="true"
                aria-busy={loading}
                aria-label={
                    status.isMutual
                        ? 'Amigos mutuos, pulsar para dejar de seguir'
                        : 'Siguiendo, pulsar para dejar de seguir'
                }
                className={`${baseClasses} ${sizeClasses} ${
                    isHovered
                        ? 'bg-rose-500/15 border-rose-500/40 text-status-danger hover:bg-rose-500/20'
                        : 'bg-elevated border-border-strong text-ink-primary hover:bg-surface'
                }`}
            >
                {loading ? (
                    <span
                        aria-hidden="true"
                        className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"
                    />
                ) : isHovered ? (
                    <FiUserMinus size={iconSize} aria-hidden="true" className="shrink-0" />
                ) : status.isMutual ? (
                    <FiUsers
                        size={iconSize}
                        aria-hidden="true"
                        className="shrink-0 text-status-success"
                    />
                ) : (
                    <FiUserCheck size={iconSize} aria-hidden="true" className="shrink-0" />
                )}
                <span>{followingLabel}</span>
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={handleToggleFollow}
            disabled={loading}
            aria-pressed="false"
            aria-busy={loading}
            aria-label={status.isFollower ? 'Seguir también a este usuario' : 'Seguir a este usuario'}
            className={`${baseClasses} ${sizeClasses} bg-brand-solid hover:bg-brand-hover text-brand-on border-transparent`}
        >
            {loading ? (
                <span
                    aria-hidden="true"
                    className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"
                />
            ) : (
                <FiUserPlus size={iconSize} aria-hidden="true" className="shrink-0" />
            )}
            <span>{status.isFollower ? 'Seguir también' : 'Seguir'}</span>
        </button>
    );
};

FollowButton.propTypes = {
    targetUserId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    initialStatus: PropTypes.object,
    onStatusChange: PropTypes.func,
    size: PropTypes.string,
};
