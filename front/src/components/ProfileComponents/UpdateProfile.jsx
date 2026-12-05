import { useEffect, useState, useContext, useMemo } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import { updateProfileService } from '../../services/profileServices';
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import profileSchema from '../../../schemas/profileSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useProfile } from '../../hooks/profilehook/useProfile';
import { FiArrowLeft, FiCamera, FiUser } from 'react-icons/fi';

export const UpdateProfile = () => {
    const location = useLocation();
    const { token, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const { id } = useParams();
    const fallbackId = id || user?.register_id;
    const { profile: fetchedProfile, updateProfile } = useProfile(fallbackId);
    const profile = useMemo(
        () => location.state?.profile || fetchedProfile || {},
        [location.state?.profile, fetchedProfile]
    );

    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    const [image, setImage] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(profileSchema),
    });

    useEffect(() => {
        if (profile && profile.profile_name) {
            let formattedDate = '';
            if (profile.birthdate) {
                try {
                    formattedDate = format(new Date(profile.birthdate), 'yyyy-MM-dd');
                } catch {
                    // fecha no válida
                }
            }
            reset({
                profile_name: profile.profile_name || '',
                profile_lastname: profile.profile_lastname || '',
                profile_username: profile.profile_username || '',
                birthdate: formattedDate,
                profile_role: profile.profile_role || 'student',
                company_name: profile.company_name || '',
            });
        }
    }, [profile, reset]);

    const onError = (formErrors) => {
        const firstError = Object.values(formErrors)[0]?.message;
        if (firstError) {
            toast.error(firstError);
        }
    };

    const handleForm = async (data) => {
        setError('');
        try {
            setSending(true);
            const formData = new FormData();
            for (const key in data) {
                if (key === 'birthdate' && data[key]) {
                    try {
                        const d = new Date(data[key]);
                        if (!isNaN(d.getTime())) {
                            formData.append(key, format(d, 'yyyy-MM-dd'));
                            continue;
                        }
                    } catch {
                        // ignore error
                    }
                }
                if (data[key] !== undefined && data[key] !== null) {
                    formData.append(key, data[key]);
                }
            }

            if (image) {
                formData.append('avatar', image);
            }

            const response = await updateProfileService({
                data: formData,
                token,
                id: fallbackId,
            });

            const updatedProfile = response?.profile || response;

            if (updateProfile && updatedProfile) {
                updateProfile(updatedProfile);
            }
            setImage(null);
            toast.success('Perfil actualizado con éxito');
            navigate(`/profile/${user?.register_id || fallbackId}`);
        } catch (err) {
            setError(err.message);
            toast.error(err.message || 'Error al actualizar perfil');
        } finally {
            setSending(false);
        }
    };

    return (
        <main className="flex-grow max-w-2xl mx-auto px-4 py-8 w-full">
            <div className="fk-card p-6 sm:p-8">
                {/* Cabecera */}
                <div className="mb-6 pb-4 border-b border-border-subtle flex items-center justify-between">
                    <div>
                        <Link
                            to={`/profile/${user?.register_id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-brand-text transition-colors mb-2 rounded-lg px-1 py-1 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <FiArrowLeft size={14} aria-hidden="true" className="shrink-0" />
                            <span>Volver a Mi Perfil</span>
                        </Link>
                        <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                            Editar Perfil
                        </h1>
                    </div>
                </div>

                <form onSubmit={handleSubmit(handleForm, onError)} className="space-y-6">
                    <input type="hidden" {...register('profile_role')} />
                    {/* Avatar uploader */}
                    <div className="fk-surface flex flex-col items-center justify-center p-4">
                        <div className="relative mb-3">
                            {image ? (
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt="Preview"
                                    className="w-28 h-28 object-cover rounded-full border-4 border-brand-solid shadow-md"
                                />
                            ) : profile.avatar ? (
                                <img
                                    loading="lazy"
                                    src={`${import.meta.env.VITE_BASE_URL}/uploads/${profile.avatar}`}
                                    alt={profile.profile_name || 'Avatar'}
                                    className="w-28 h-28 object-cover rounded-full border-4 border-border-strong shadow-md"
                                />
                            ) : (
                                <div className="w-28 h-28 rounded-full bg-surface flex items-center justify-center text-3xl text-ink-muted font-bold border-4 border-border-strong">
                                    {profile.profile_name?.[0]?.toUpperCase() || (
                                        <FiUser size={32} aria-hidden="true" className="shrink-0" />
                                    )}
                                </div>
                            )}
                        </div>

                        <label
                            htmlFor="avatar"
                            className="fk-btn-secondary px-4 py-2 min-h-[40px] text-xs cursor-pointer"
                        >
                            <FiCamera size={14} aria-hidden="true" className="shrink-0" />
                            <span>{image ? 'Cambiar imagen' : 'Subir nuevo avatar'}</span>
                            <input
                                type="file"
                                id="avatar"
                                name="avatar"
                                accept="image/*"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setImage(e.target.files[0]);
                                    }
                                }}
                                className="hidden"
                            />
                        </label>
                        {image && (
                            <button
                                type="button"
                                onClick={() => setImage(null)}
                                className="text-xs text-status-danger hover:underline mt-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded px-1"
                            >
                                Cancelar nueva foto
                            </button>
                        )}
                        {errors.avatar && (
                            <p className="fk-error-text">
                                {errors.avatar?.message}
                            </p>
                        )}
                    </div>

                    {/* Fila: Nombre y Apellidos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="profile_name"
                                className="fk-label"
                            >
                                Nombre
                            </label>
                            <input
                                type="text"
                                id="profile_name"
                                {...register('profile_name')}
                                className="fk-input"
                            />
                            {errors.profile_name && (
                                <p className="fk-error-text">
                                    {errors.profile_name?.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="profile_lastname"
                                className="fk-label"
                            >
                                Apellidos
                            </label>
                            <input
                                type="text"
                                id="profile_lastname"
                                {...register('profile_lastname')}
                                className="fk-input"
                            />
                            {errors.profile_lastname && (
                                <p className="fk-error-text">
                                    {errors.profile_lastname?.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Nickname y Fecha de Nacimiento */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="profile_username"
                                className="fk-label"
                            >
                                Nickname
                            </label>
                            <input
                                type="text"
                                id="profile_username"
                                {...register('profile_username')}
                                className="fk-input"
                            />
                            {errors.profile_username && (
                                <p className="fk-error-text">
                                    {errors.profile_username?.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="birthdate"
                                className="fk-label"
                            >
                                Fecha de nacimiento
                            </label>
                            <input
                                type="date"
                                id="birthdate"
                                {...register('birthdate')}
                                className="fk-input"
                            />
                            {errors.birthdate && (
                                <p className="fk-error-text">
                                    {errors.birthdate?.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Rol (Solo lectura con nota informativa) */}
                    <div>
                        <label
                            htmlFor="profile_role"
                            className="fk-label"
                        >
                            Rol actual
                        </label>
                        <input
                            type="text"
                            id="profile_role"
                            value={profile.profile_role || 'student'}
                            readOnly
                            className="fk-input bg-canvas text-ink-secondary border-border-subtle cursor-default"
                        />
                        <p className="text-xs text-ink-muted mt-1">
                            * Para solicitar un cambio de rol ponte en contacto con los administradores de la plataforma.
                        </p>
                    </div>

                    {/* Empresa (si aplica) */}
                    {profile.company_name && (
                        <div>
                            <label
                                htmlFor="company_name"
                                className="fk-label"
                            >
                                Empresa
                            </label>
                            <input
                                type="text"
                                id="company_name"
                                {...register('company_name')}
                                className="fk-input"
                            />
                            {errors.company_name && (
                                <p className="fk-error-text">
                                    {errors.company_name?.message}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Botón submit */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={sending}
                            className="fk-btn-primary w-full"
                        >
                            {sending ? 'Guardando cambios...' : 'Guardar y Actualizar Perfil'}
                        </button>
                    </div>

                    {error && (
                        <p className="fk-error-text text-center mt-2">{error}</p>
                    )}
                </form>
            </div>
        </main>
    );
};

UpdateProfile.propTypes = {
    updateProfile: PropTypes.func,
    profile: PropTypes.object,
};

