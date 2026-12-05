import { useContext, useEffect, useState } from 'react';
import { deleteProjectService, updateProjectService } from '../services';
import { AuthContext } from '../context/AuthContext';
import PropTypes from 'prop-types';

import { toast } from 'react-hot-toast';

import { useNavigate, useParams } from 'react-router-dom';
import useProject from '../hooks/useProject';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema } from '../../schemas/projectShema';
import { ImageAdjusterModal } from './ImageAdjusterModal';
import { FiImage, FiScissors, FiX } from 'react-icons/fi';

export const UpdateProject = ({ updateProject, removeProject }) => {
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    const [image, setImage] = useState(null);
    const [rawImage, setRawImage] = useState(null);
    const [isAdjusterOpen, setIsAdjusterOpen] = useState(false);

    const { token } = useContext(AuthContext);

    const { id } = useParams();

    const { project } = useProject(id);
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm({
        mode: 'onTouched',
        resolver: zodResolver(projectSchema),
    });
    useEffect(() => {
        if (project) {
            setValue('project_title', project.project_title);
            setValue('project_description', project.project_description);
            setValue('project_url', project.project_url);
        }
    }, [project, setValue]);
    const navigate = useNavigate();

    const deleteProject = async (id) => {
        try {
            await deleteProjectService({ id, token });
            if (removeProject) {
                removeProject(id);
            }
            toast.success('Has eliminado el proyecto con éxito!');
            navigate('/projects');
        } catch (error) {
            setError(error.message);
            toast.error(error.message || 'Error al eliminar el proyecto');
        }
    };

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

            await updateProjectService({
                data: formData,
                token,
                id,
            });

            if (typeof updateProject === 'function') {
                updateProject({ ...project, ...data });
            }

            setImage(null);
            toast.success('Proyecto actualizado con éxito');
            navigate(`/project/${id}`);
        } catch (error) {
            setError(error.message);
            toast.error(error.message || 'Ha habido un problema al modificar el proyecto');
        } finally {
            setSending(false);
        }
    };
    return (
        <main className="flex-grow max-w-2xl mx-auto px-4 sm:px-6 py-10 w-full">
            <div className="fk-card p-6 sm:p-8">
                <h1 className="text-2xl sm:text-3xl text-center text-ink-primary font-bold mb-6 tracking-tight">
                    {project?.project_title ? `Editar: ${project.project_title}` : 'Editar proyecto'}
                </h1>
                <form
                    noValidate
                    className="space-y-4"
                    onSubmit={handleSubmit(handleForm)}
                >
                    {/* Imagen del proyecto */}
                    <div className="flex justify-center mb-2">
                        {project?.project_photo ? (
                            <img
                                loading="lazy"
                                src={`${
                                    import.meta.env.VITE_BASE_URL
                                }/uploads/${project.project_photo}`}
                                alt={project?.project_title || 'Proyecto'}
                                className="w-44 h-44 object-cover rounded-xl border border-border-subtle shadow-sm"
                            />
                        ) : (
                            <img
                                className="w-32 h-32 object-contain rounded-xl bg-elevated border border-border-subtle p-2"
                                src="/apple-touch-icon.png"
                                alt="Logo de frankenstein"
                            />
                        )}
                    </div>
                    {/* FIN Imagen del proyecto -------------------------------- */}

                    <fieldset>
                        <label htmlFor="project_title" className="fk-label">
                            Título del proyecto
                        </label>
                        <input
                            className="fk-input"
                            type="text"
                            id="project_title"
                            name="project_title"
                            {...register('project_title')}
                        />
                        <p className="fk-error-text min-h-[1rem]">
                            {errors.project_title?.message}
                        </p>
                    </fieldset>

                    <fieldset>
                        <label
                            htmlFor="project_description"
                            className="fk-label"
                        >
                            Descripción
                        </label>
                        <textarea
                            className="fk-input min-h-[110px]"
                            type="text"
                            rows="4"
                            id="project_description"
                            name="project_description"
                            {...register('project_description')}
                        />
                        <p className="fk-error-text min-h-[1rem]">
                            {errors.project_description?.message}
                        </p>
                    </fieldset>

                    <fieldset className="mb-4">
                        <label htmlFor="project_url" className="fk-label">
                            URL
                        </label>
                        <input
                            className="fk-input"
                            type="url"
                            id="project_url"
                            name="project_url"
                            // defaultValue={project.project_url}
                            {...register('project_url')}
                        />
                        <p className="fk-error-text min-h-[1rem]">
                            {errors.project_url?.message}
                        </p>
                    </fieldset>

                    <fieldset className="mb-4">
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="fk-label mb-0">
                                Portada del proyecto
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
                                <div className="relative w-full h-44 bg-zinc-950/90 flex items-center justify-center overflow-hidden">
                                    <img
                                        src={URL.createObjectURL(image)}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-2.5 bg-elevated border-t border-border-subtle flex items-center justify-between gap-2 text-xs text-ink-primary">
                                    <span className="truncate max-w-[130px] text-ink-secondary font-medium">
                                        {image.name || 'Nueva portada'}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsAdjusterOpen(true)}
                                            className="px-2.5 py-1.5 min-h-[36px] bg-brand-solid hover:bg-brand-hover text-brand-on font-semibold rounded-lg shadow-sm flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                        >
                                            <FiScissors size={14} aria-hidden="true" className="shrink-0" />
                                            <span>Ajustar</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setImage(null);
                                                setRawImage(null);
                                            }}
                                            className="inline-flex items-center justify-center px-2.5 py-1.5 min-h-[36px] bg-status-danger text-white dark:text-canvas hover:opacity-90 rounded-lg transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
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
                                htmlFor="project_photo_update"
                                className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-border-strong hover:border-brand-solid rounded-xl cursor-pointer bg-elevated hover:bg-surface transition-colors p-3 text-center group"
                            >
                                <FiImage
                                    size={24}
                                    aria-hidden="true"
                                    className="mb-1.5 text-ink-muted group-hover:text-brand-text transition-colors shrink-0"
                                />
                                <p className="text-xs font-semibold text-ink-primary">
                                    Seleccionar nueva imagen para la portada
                                </p>
                                <input
                                    type="file"
                                    id="project_photo_update"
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

                        <ImageAdjusterModal
                            isOpen={isAdjusterOpen}
                            imageFile={rawImage}
                            aspectRatio={16 / 9}
                            onSave={(adjustedFile) => {
                                setImage(adjustedFile);
                            }}
                            onClose={() => setIsAdjusterOpen(false)}
                        />
                    </fieldset>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                            disabled={sending}
                            className="fk-btn-primary w-full sm:w-1/2 cursor-pointer"
                        >
                            {sending ? 'Enviando...' : 'Modificar proyecto'}
                        </button>

                        <button
                            type="button"
                            disabled={sending}
                            className="fk-btn-danger w-full sm:w-1/2 cursor-pointer"
                            onClick={() => {
                                if (
                                    project?.project_id &&
                                    window.confirm('¿Estás seguro de que quieres eliminar este proyecto?')
                                ) {
                                    deleteProject(project.project_id);
                                }
                            }}
                        >
                            {sending ? 'Procesando...' : 'Eliminar proyecto'}
                        </button>
                    </div>
                    {error ? <p className="fk-error-text text-center mt-2">{error}</p> : null}
                </form>
            </div>
        </main>
    );
};
UpdateProject.propTypes = {
    updateProject: PropTypes.func,
    removeProject: PropTypes.func,
};
