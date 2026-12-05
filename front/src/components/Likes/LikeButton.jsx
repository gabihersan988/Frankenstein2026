import { useState, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { AuthContext } from '../../context/AuthContext';
import { toggleProjectLikeService, getProjectLikesService } from '../../services/likeService';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const LikeButton = ({ projectId, initialLikesCount = 0, size = 'normal', showLabel = false }) => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [likesCount, setLikesCount] = useState(Number(initialLikesCount) || 0);
    const [isLiked, setIsLiked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setLikesCount(Number(initialLikesCount) || 0);
    }, [initialLikesCount]);

    useEffect(() => {
        if (!projectId) return;

        let isMounted = true;
        const checkLikeStatus = async () => {
            try {
                const data = await getProjectLikesService({ projectId, token });
                if (isMounted) {
                    setIsLiked(data.isLiked);
                    if (data.likesCount !== undefined) {
                        setLikesCount(data.likesCount);
                    }
                }
            } catch {
                // Silently ignore
            }
        };

        checkLikeStatus();
        return () => {
            isMounted = false;
        };
    }, [projectId, token]);

    const handleToggleLike = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user || !token) {
            toast('Inicia sesión para dar Me Gusta', { icon: '❤️' });
            navigate('/login');
            return;
        }

        if (loading) return;

        // Optimistic UI update
        const prevLiked = isLiked;
        const prevCount = likesCount;

        setIsLiked(!prevLiked);
        setLikesCount((prev) => (prevLiked ? Math.max(0, prev - 1) : prev + 1));
        setAnimate(true);
        setTimeout(() => setAnimate(false), 300);

        try {
            setLoading(true);
            const data = await toggleProjectLikeService({ projectId, token });
            setIsLiked(data.isLiked);
            setLikesCount(data.likesCount);
            if (data.isLiked) {
                toast.success('¡Te gusta este proyecto! ❤️');
            }
        } catch (err) {
            // Revert on error
            setIsLiked(prevLiked);
            setLikesCount(prevCount);
            toast.error(err.message || 'Error al procesar el like');
        } finally {
            setLoading(false);
        }
    };

    const isSmall = size === 'small';
    const isLarge = size === 'large';

    const sizeClasses = isLarge
        ? 'px-4 py-2.5 text-sm min-h-[44px] min-w-[44px] rounded-xl'
        : isSmall
        ? 'px-2.5 py-1 text-xs min-h-[44px] min-w-[44px] lg:min-h-[30px] lg:min-w-0 rounded-lg'
        : 'px-3 py-1.5 text-xs min-h-[44px] min-w-[44px] lg:min-h-[36px] rounded-xl';

    const stateClasses = isLiked
        ? 'bg-rose-500/15 border-rose-500/40 text-status-danger hover:bg-rose-500/20'
        : isSmall
        ? 'bg-surface border-border-subtle text-ink-secondary hover:text-status-danger hover:border-status-danger hover:bg-elevated'
        : 'bg-elevated border-border-strong text-ink-secondary hover:text-status-danger hover:border-status-danger hover:bg-surface';

    return (
        <button
            type="button"
            onClick={handleToggleLike}
            disabled={loading}
            aria-label={isLiked ? 'Ya no me gusta' : 'Me gusta'}
            aria-pressed={isLiked}
            className={`group inline-flex items-center justify-center gap-1.5 border font-semibold transition-colors duration-200 select-none shadow-sm active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled-text disabled:border-border-subtle disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${sizeClasses} ${stateClasses}`}
        >
            <span
                aria-hidden="true"
                className={`transition-transform duration-200 inline-flex items-center justify-center leading-none ${
                    animate ? 'scale-125' : 'group-hover:scale-110'
                }`}
            >
                {isLiked ? (
                    <FaHeart size={isLarge ? 16 : 13} />
                ) : (
                    <FiHeart size={isLarge ? 16 : 13} />
                )}
            </span>
            <span className="font-bold tabular-nums">{likesCount}</span>
            {showLabel && (
                <span className="font-medium text-xs hidden sm:inline">
                    {isLiked ? 'Te gusta' : 'Me gusta'}
                </span>
            )}
        </button>
    );
};

LikeButton.propTypes = {
    projectId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    initialLikesCount: PropTypes.number,
    size: PropTypes.string,
    showLabel: PropTypes.bool,
};
