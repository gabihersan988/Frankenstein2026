import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { insertProfileService } from '../../services/profileServices';
import { useNavigate } from 'react-router-dom';
import profileSchema from '../../../schemas/profileSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import {
    FiBookOpen,
    FiBriefcase,
    FiCamera,
    FiStar,
    FiUser,
    FiUserCheck,
} from 'react-icons/fi';

export const NewProfile = () => {
    const { token, user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    const [isCompany, setIsCompany] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(profileSchema),
    });

    useEffect(() => {
        if (image) {
            const objectUrl = URL.createObjectURL(image);
            setPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else {
            setPreview(null);
        }
    }, [image]);

    const onSubmit = async (data) => {
        setError('');
        try {
            setSending(true);
            const formData = new FormData();
            for (const key in data) {
                formData.append(key, data[key]);
            }
            if (image) {
                formData.append('avatar', image);
            }
            const { profile_id } = await insertProfileService({
                formData,
                token,
            });
            setUser({ ...user, profile_id });
            toast.success('¡Perfil creado exitosamente!');
            navigate(`/profile/${user.register_id}`);
        } catch (err) {
            setError(err.message);
            toast.error(err.message || 'Error al crear perfil');
        } finally {
            setSending(false);
        }
    };

    const handleRoleChange = (event) => {
        const selectedRole = event.target.value;
        setIsCompany(selectedRole === 'company');
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setImage(e.target.files[0]);
        }
    };

    return (
        <main className="flex-grow max-w-2xl mx-auto px-4 py-8 w-full">
            <div className="fk-card p-6 sm:p-8">
                <div className="text-center mb-6 pb-4 border-b border-border-subtle">
                    <FiUserCheck
                        size={36}
                        aria-hidden="true"
                        className="mx-auto mb-2 text-brand-text shrink-0"
                    />
                    <h1 className="text-2xl font-bold text-ink-primary tracking-tight">
                        Crea tu Perfil Profesional
                    </h1>
                    <p className="text-sm text-ink-secondary mt-1 max-w-md mx-auto">
                        Preséntate ante la comunidad para colaborar en proyectos y participar en los debates.
                    </p>
                </div>

                <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Foto de perfil */}
                    <div className="fk-surface flex flex-col items-center justify-center p-4">
                        <div className="relative h-28 w-28 rounded-full bg-surface overflow-hidden border-4 border-brand-solid shadow-md mb-3">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Avatar Preview"
                                    className="rounded-full object-cover h-full w-full"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full w-full text-ink-muted">
                                    <FiUser size={36} aria-hidden="true" className="shrink-0" />
                                </div>
                            )}
                        </div>

                        <label
                            htmlFor="avatar"
                            className="fk-btn-secondary px-4 py-2 min-h-[40px] text-xs cursor-pointer"
                        >
                            <FiCamera size={14} aria-hidden="true" className="shrink-0" />
                            <span>{image ? 'Cambiar foto elegida' : 'Subir foto de avatar'}</span>
                            <input
                                type="file"
                                id="avatar"
                                name="avatar"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                        </label>
                        {image && (
                            <button
                                type="button"
                                onClick={() => setImage(null)}
                                className="text-xs text-status-danger hover:underline mt-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded px-1"
                            >
                                Quitar foto
                            </button>
                        )}
                    </div>

                    {/* Fila: Nombre y Apellidos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="profile_name"
                                className="fk-label"
                            >
                                Nombre *
                            </label>
                            <input
                                type="text"
                                id="profile_name"
                                placeholder="Tu nombre"
                                className="fk-input"
                                {...register('profile_name')}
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
                                Apellidos *
                            </label>
                            <input
                                type="text"
                                id="profile_lastname"
                                placeholder="Tus apellidos"
                                className="fk-input"
                                {...register('profile_lastname')}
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
                                Nickname único *
                            </label>
                            <input
                                type="text"
                                id="profile_username"
                                placeholder="Ej: dev_pro"
                                className="fk-input"
                                {...register('profile_username')}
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
                                Fecha de nacimiento *
                            </label>
                            <input
                                type="date"
                                id="birthdate"
                                min="1924-01-01"
                                max="2021-01-01"
                                className="fk-input"
                                {...register('birthdate')}
                            />
                            {errors.birthdate && (
                                <p className="fk-error-text">
                                    {errors.birthdate?.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Tipo de Usuario */}
                    <div>
                        <label
                            htmlFor="profile_role"
                            className="fk-label"
                        >
                            Tipo de Perfil *
                        </label>
                        <select
                            id="profile_role"
                            className="fk-input"
                            {...register('profile_role')}
                            onChange={handleRoleChange}
                        >
                            <option value="">Selecciona tu rol...</option>
                            <option value="student">Estudiante (Aprender y mostrar proyectos)</option>
                            <option value="expert">Experto (Desarrollador profesional)</option>
                            <option value="company">Empresa (Publicar y evaluar proyectos)</option>
                        </select>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-ink-secondary">
                            <span className="inline-flex items-center gap-1">
                                <FiBookOpen size={13} aria-hidden="true" className="shrink-0" />
                                <span>Estudiante</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <FiStar size={13} aria-hidden="true" className="shrink-0" />
                                <span>Experto</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <FiBriefcase size={13} aria-hidden="true" className="shrink-0" />
                                <span>Empresa</span>
                            </span>
                        </div>
                        {errors.profile_role && (
                            <p className="fk-error-text">
                                {errors.profile_role?.message}
                            </p>
                        )}
                    </div>

                    {isCompany && (
                        <div>
                            <label
                                htmlFor="company_name"
                                className="fk-label"
                            >
                                Nombre de la Empresa *
                            </label>
                            <input
                                type="text"
                                id="company_name"
                                placeholder="Ej: Tech Solutions SL"
                                className="fk-input"
                                {...register('company_name')}
                            />
                            {errors.company_name && (
                                <p className="fk-error-text">
                                    {errors.company_name?.message}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Botón de envío */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={!isValid || sending}
                            className="fk-btn-primary w-full"
                        >
                            {sending ? 'Creando perfil...' : 'Completar y Guardar Perfil'}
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
