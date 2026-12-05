import { useState, useEffect, useContext, useCallback } from 'react';
import { FiSearch, FiMessageSquare } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { getCommunityMembersService } from '../../services/communityService';
import { FollowButton } from './FollowButton';
import { ChatModal } from '../Messages/ChatModal';
import { Link } from 'react-router-dom';
import Loading from '../loading';

export const CommunityDirectory = () => {
    const { token, user } = useContext(AuthContext);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedChatUser, setSelectedChatUser] = useState(null);

    const loadMembers = useCallback(async (isInitial = false) => {
        try {
            if (isInitial) setLoading(true);
            setError('');
            const data = await getCommunityMembersService({ token });
            setMembers(data || []);
        } catch (err) {
            setError(err.message || 'No se pudo cargar la comunidad');
        } finally {
            if (isInitial) setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        loadMembers(true);
    }, [loadMembers]);

    const filteredMembers = members.filter((m) => {
        const query = searchTerm.toLowerCase();
        const fullName = `${m.profile_name || ''} ${m.profile_lastname || ''}`.toLowerCase();
        const username = (m.profile_username || m.usernameOfRegister || '').toLowerCase();
        const role = (m.profile_role || '').toLowerCase();
        return fullName.includes(query) || username.includes(query) || role.includes(query);
    });

    const roleBadges = {
        student: { label: 'Estudiante', color: 'bg-elevated text-status-info border-border-subtle' },
        expert: { label: 'Experto', color: 'bg-elevated text-status-warning border-border-subtle' },
        company: { label: 'Empresa', color: 'bg-elevated text-status-success border-border-subtle' },
    };

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <Loading />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 bg-rose-500/15 border border-rose-500/30 text-status-danger rounded-2xl text-center text-sm font-medium">
                {error}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Buscador de miembros */}
            <div className="fk-card flex flex-col sm:flex-row items-center justify-between gap-4 p-4">
                <div className="relative w-full sm:max-w-md">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ink-muted">
                        <FiSearch size={15} aria-hidden="true" />
                    </span>
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Buscar por nombre, @username o rol (estudiante, experto, empresa)..."
                        aria-label="Buscar miembros de la comunidad"
                        className="fk-input pl-10"
                    />
                </div>
                <span className="text-xs text-ink-muted self-end sm:self-center font-medium">
                    {filteredMembers.length} {filteredMembers.length === 1 ? 'miembro' : 'miembros'} encontrados
                </span>
            </div>

            {/* Parrilla de miembros */}
            {filteredMembers.length === 0 ? (
                <div className="fk-card text-center py-16 p-8">
                    <FiSearch
                        className="text-3xl mx-auto mb-3 text-ink-muted"
                        aria-hidden="true"
                    />
                    <h2 className="text-lg font-bold text-ink-primary mb-1">
                        No se encontraron miembros
                    </h2>
                    <p className="text-sm text-ink-secondary max-w-sm mx-auto">
                        Prueba con otros términos de búsqueda para encontrar estudiantes, expertos o empresas.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredMembers.map((m) => {
                        const displayName =
                            m.profile_name && m.profile_lastname
                                ? `${m.profile_name} ${m.profile_lastname}`
                                : m.usernameOfRegister || m.email?.split('@')[0] || 'Usuario';
                        const badge = roleBadges[m.profile_role] || {
                            label: m.profile_role || 'Miembro',
                            color: 'bg-elevated text-ink-secondary border-border-subtle',
                        };

                        const isMe = user && Number(user.register_id) === Number(m.register_id);

                        return (
                            <article
                                key={m.register_id}
                                className="fk-card-interactive p-5 flex flex-col justify-between min-w-0"
                            >
                                <div className="flex items-start gap-3.5 mb-4">
                                    <Link
                                        to={`/profilepublic/${m.register_id}`}
                                        aria-label={`Ver perfil de ${displayName}`}
                                        className="shrink-0 group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                    >
                                        {m.avatar ? (
                                            <img
                                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${m.avatar}`}
                                                alt={displayName}
                                                className="w-14 h-14 rounded-full object-cover border-2 border-border-subtle group-hover:border-brand-solid transition-colors"
                                            />
                                        ) : (
                                            <div className="w-14 h-14 rounded-full bg-elevated text-ink-primary font-bold flex items-center justify-center text-lg border-2 border-border-subtle group-hover:border-brand-solid transition-colors">
                                                {displayName[0]?.toUpperCase() || 'U'}
                                            </div>
                                        )}
                                    </Link>

                                    <div className="min-w-0 flex-grow">
                                        <Link
                                            to={`/profilepublic/${m.register_id}`}
                                            className="font-bold text-sm sm:text-base text-ink-primary hover:text-brand-text transition-colors line-clamp-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                        >
                                            {displayName}
                                        </Link>
                                        <p className="text-xs text-ink-muted truncate">
                                            @{m.profile_username || m.usernameOfRegister || 'usuario'}
                                        </p>
                                        <span
                                            className={`inline-block mt-1.5 px-2.5 py-0.5 text-[11px] font-semibold rounded-full border ${badge.color}`}
                                        >
                                            {badge.label}
                                        </span>
                                    </div>
                                </div>

                                {/* Estadísticas de proyectos */}
                                <div className="flex items-center gap-4 py-2 px-3 bg-elevated border border-border-subtle rounded-xl text-xs text-ink-secondary mb-4">
                                    <div>
                                        <span className="font-bold text-ink-primary">{m.projects_count || 0}</span>{' '}
                                        <span>proyectos</span>
                                    </div>
                                    <span aria-hidden="true" className="text-ink-muted">•</span>
                                    <div>
                                        <span className="font-bold text-ink-primary">{m.followers_count || 0}</span>{' '}
                                        <span>seguidores</span>
                                    </div>
                                </div>

                                {/* Acciones: Seguir y Mensaje */}
                                {!isMe ? (
                                    <div className="flex items-center gap-2 pt-3 border-t border-border-subtle">
                                        <div className="flex-grow">
                                            <FollowButton
                                                targetUserId={m.register_id}
                                                size="small"
                                                onStatusChange={(newStatus) => {
                                                    setMembers((prev) =>
                                                        prev.map((item) =>
                                                            Number(item.register_id) === Number(m.register_id)
                                                                ? { ...item, followers_count: newStatus.followersCount }
                                                                : item
                                                        )
                                                    );
                                                }}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedChatUser(m)}
                                            className="fk-btn-secondary !px-3 !py-1.5 !text-xs !min-h-[44px] lg:!min-h-[34px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                            title="Enviar mensaje directo"
                                        >
                                            <FiMessageSquare size={14} aria-hidden="true" />
                                            <span>Mensaje</span>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center py-1.5 text-xs font-semibold text-ink-muted border-t border-border-subtle">
                                        (Tu perfil)
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            )}

            {selectedChatUser && (
                <ChatModal
                    isOpen={Boolean(selectedChatUser)}
                    onClose={() => setSelectedChatUser(null)}
                    targetUser={selectedChatUser}
                />
            )}
        </div>
    );
};
