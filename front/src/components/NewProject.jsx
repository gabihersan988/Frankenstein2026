import { useContext, useState } from 'react';
import { sendProjectService } from '../services';
import { AuthContext } from '../context/AuthContext';
import PropTypes from 'prop-types';

import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema } from '../../schemas/projectShema';
import { useProfile } from '../hooks/profilehook/useProfile';
import { ImageAdjusterModal } from './ImageAdjusterModal';
import { FiImage, FiScissors, FiX } from 'react-icons/fi';

export const NewProject2 = ({ addProject }) => {
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    const [image, setImage] = useState(null);
    const [rawImage, setRawImage] = useState(null);
    const [isAdjusterOpen, setIsAdjusterOpen] = useState(false);

    const { token, user } = useContext(AuthContext);
    const { profile } = useProfile(user?.register_id);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(projectSchema),
    });

    //redireccionar
    const navigate = useNavigate();

    const handleForm = async (data) => {
        try {
            setSending(true);

            const formData = new FormData();
            for (const key in data) {
                formData.append(key, data[key]);
            }
            if (image) {
                formData.append('project_photo', image);
            }

            const project = await sendProjectService({ data: formData, token });

            addProject(project);
            navigate(`/project/${project.project_id}`);

            setImage(null);
            setRawImage(null);
            toast.success('Agregado proyecto con éxito');
        } catch (error) {
            setError(error.message);
            toast.error('Ha habido un problema al agregar el proyecto');
        } finally {
            setSending(false);
        }
    };
    return (
        <main className="flex-grow max-w-2xl mx-auto px-4 sm:px-6 py-10 w-full">
            <div className="fk-card p-6 sm:p-8">
                <h1 className="text-2xl sm:text-3xl text-center text-ink-primary font-extrabold mb-6 tracking-tight">
                    Publicar Proyecto
                </h1>
                <form
                    noValidate
                    className="space-y-4"
                    onSubmit={handleSubmit(handleForm)}
                >
                    <section className="space-y-4">
                        {/* Selector de Imagen con Previsualización y Herramienta de Ajuste */}
                        <div className="flex flex-col space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="fk-label mb-0">
                                    Portada del proyecto (Opcional)
                                </label>
                                {image && (
                                    <button
                                        type="button"
                                        onClick={() => setIsAdjusterOpen(true)}
                                        className="text-xs font-semibold text-brand-text hover:underline flex items-center gap-1 rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                    >
                                        <FiScissors size={14} aria-hidden="true" className="shrink-0" />
                                        <span>Reajustar encuadre</span>
                                    </button>
                                )}
                            </div>
                            
                            {image ? (
                                <div className="relative w-full rounded-xl overflow-hidden border-2 border-brand-solid bg-elevated shadow-sm flex flex-col">
                                    <div className="relative w-full h-52 bg-zinc-950/90 flex items-center justify-center overflow-hidden">
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Barra de herramientas sobre la imagen */}
                                    <div className="p-2.5 bg-elevated border-t border-border-subtle flex items-center justify-between gap-2 text-xs text-ink-primary">
                                        <span className="truncate max-w-[130px] text-ink-secondary font-medium">
                                            {image.name || 'Portada'}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setIsAdjusterOpen(true)}
                                                className="px-2.5 py-1.5 min-h-[36px] bg-brand-solid hover:bg-brand-hover text-brand-on font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                                title="Ajustar encuadre, zoom y recorte"
                                            >
                                                <FiScissors size={14} aria-hidden="true" className="shrink-0" />
                                                <span>Ajustar</span>
                                            </button>
                                            <label
                                                htmlFor="project_photo_replace"
                                                className="px-2.5 py-1.5 min-h-[36px] inline-flex items-center bg-surface hover:bg-canvas text-ink-primary border border-border-strong font-medium rounded-lg transition-colors cursor-pointer"
                                            >
                                                Cambiar
                                                <input
                                                    type="file"
                                                    id="project_photo_replace"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        if (e.target.files && e.target.files[0]) {
                                                            const file = e.target.files[0];
                                                            setRawImage(file);
                                                            setImage(file);
                                                            setIsAdjusterOpen(true);
                                                        }
                                                    }}
                                                />
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setImage(null);
                                                    setRawImage(null);
                                                }}
                                                className="inline-flex items-center justify-center px-2.5 py-1.5 min-h-[36px] bg-status-danger text-white dark:text-canvas hover:opacity-90 font-medium rounded-lg transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                                title="Quitar imagen"
                                                aria-label="Quitar imagen"
                                            >
                                                <FiX size={14} aria-hidden="true" className="shrink-0" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <label
                                    htmlFor="project_photo"
                                    className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-border-strong hover:border-brand-solid rounded-xl cursor-pointer bg-elevated hover:bg-surface transition-colors p-4 text-center group"
                                >
                                    <div className="flex flex-col items-center justify-center">
                                        <FiImage
                                            size={28}
                                            aria-hidden="true"
                                            className="mb-1.5 text-ink-muted group-hover:text-brand-text group-hover:scale-110 transition-all shrink-0"
                                        />
                                        <p className="text-sm font-semibold text-ink-primary">
                                            Haz clic para seleccionar y ajustar imagen
                                        </p>
                                        <p className="text-xs text-ink-secondary mt-1">
                                            Podrás recortar, hacer zoom y centrar el encuadre (16:9)
                                        </p>
                                    </div>
                                    <input
                                        type="file"
                                        id="project_photo"
                                        name="project_photo"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                const file = e.target.files[0];
                                                setRawImage(file);
                                                setImage(file);
                                                setIsAdjusterOpen(true);
                                            }
                                        }}
                                    />
                                </label>
                            )}
                        </div>

                        {/* Modal para Ajustar y Recortar la Imagen */}
                        <ImageAdjusterModal
                            isOpen={isAdjusterOpen}
                            imageFile={rawImage}
                            aspectRatio={16 / 9}
                            onSave={(adjustedFile) => {
                                setImage(adjustedFile);
                            }}
                            onClose={() => setIsAdjusterOpen(false)}
                        />

                        {/* Título del proyecto */}
                        <fieldset>
                            <label
                                htmlFor="project_title"
                                className="fk-label"
                            >
                                Título del proyecto *
                            </label>
                            <input
                                className="fk-input"
                                type="text"
                                id="project_title"
                                placeholder="Ej: Frankenstein Red Social"
                                {...register('project_title')}
                            />
                            {errors.project_title && (
                                <p className="fk-error-text">
                                    {errors.project_title.message}
                                </p>
                            )}
                        </fieldset>

                        {/* Descripción */}
                        <fieldset>
                            <label
                                htmlFor="project_description"
                                className="fk-label"
                            >
                                Descripción *
                            </label>
                            <textarea
                                className="fk-input min-h-[96px]"
                                id="project_description"
                                rows="3"
                                placeholder="Explica qué tecnologías usaste y cuál es el objetivo..."
                                {...register('project_description')}
                            />
                            {errors.project_description && (
                                <p className="fk-error-text">
                                    {errors.project_description.message}
                                </p>
                            )}
                        </fieldset>

                        {/* URL del proyecto */}
                        <fieldset>
                            <label
                                htmlFor="project_url"
                                className="fk-label"
                            >
                                Enlace / URL del proyecto *
                            </label>
                            <input
                                className="fk-input"
                                type="url"
                                id="project_url"
                                placeholder="https://github.com/tu-usuario/proyecto"
                                {...register('project_url')}
                            />
                            {errors.project_url && (
                                <p className="fk-error-text">
                                    {errors.project_url.message}
                                </p>
                            )}
                        </fieldset>

                        {/* Botón de acción */}
                        {!profile?.is_company_validated &&
                        profile?.profile_role === 'company' ? (
                            <p className="text-sm text-status-danger bg-status-danger/10 border border-status-danger/30 p-3 rounded-xl font-medium">
                                Tu empresa aún no está validada. No puedes publicar proyectos hasta su validación.
                            </p>
                        ) : (
                            <button
                                type="submit"
                                disabled={sending}
                                className="fk-btn-primary w-full cursor-pointer"
                            >
                                {sending ? 'Publicando proyecto...' : 'Publicar proyecto'}
                            </button>
                        )}
                    </section>

                    {error && (
                        <p className="text-sm text-status-danger mt-3 text-center bg-status-danger/10 border border-status-danger/30 p-2.5 rounded-xl font-medium">
                            {error}
                        </p>
                    )}
                </form>
            </div>
        </main>
    );
};
NewProject2.propTypes = {
    addProject: PropTypes.func,
};
