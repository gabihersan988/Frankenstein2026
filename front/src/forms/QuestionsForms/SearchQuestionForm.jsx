import PropType from 'prop-types';
import { useState } from 'react';
import { FiSearch, FiTag, FiX } from 'react-icons/fi';

const SearchForm = ({ setSearchParams, loading }) => {
    const [question_title, setQuestion_title] = useState('');
    const [technology, setTechnology] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const params = {};
        if (question_title.trim()) params.question_title = question_title.trim();
        if (technology.trim()) params.technology = technology.trim();
        setSearchParams(new URLSearchParams(params));
    };

    const handleClear = () => {
        setQuestion_title('');
        setTechnology('');
        setSearchParams(new URLSearchParams({}));
    };

    return (
        <form
            onSubmit={handleSubmit}
            aria-label="Buscar y filtrar preguntas"
            className="fk-card p-3.5 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center gap-3"
        >
            <div className="relative flex-1 w-full">
                <label htmlFor="question_title" className="sr-only">
                    Buscar por palabra clave en la pregunta
                </label>
                <FiSearch
                    size={16}
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                />
                <input
                    type="text"
                    id="question_title"
                    placeholder="Buscar por palabra clave en la pregunta..."
                    value={question_title}
                    onChange={(e) => setQuestion_title(e.target.value)}
                    className="fk-input pl-10"
                />
            </div>

            <div className="relative w-full md:w-64">
                <label htmlFor="technology" className="sr-only">
                    Filtrar por tecnología
                </label>
                <FiTag
                    size={16}
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                />
                <input
                    type="text"
                    id="technology"
                    placeholder="Tecnología (ej: React, Node)"
                    value={technology}
                    onChange={(e) => setTechnology(e.target.value)}
                    className="fk-input pl-10"
                />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                <button
                    type="submit"
                    disabled={loading}
                    className="fk-btn-primary flex-1 md:flex-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                    <FiSearch size={15} aria-hidden="true" />
                    <span>{loading ? 'Buscando...' : 'Buscar'}</span>
                </button>
                {(question_title || technology) && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="fk-btn-ghost min-h-[44px] px-3.5 text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        aria-label="Limpiar filtros de búsqueda"
                        title="Limpiar filtros"
                    >
                        <FiX size={15} aria-hidden="true" />
                        <span>Limpiar</span>
                    </button>
                )}
            </div>
        </form>
    );
};

// Validamos las props.
SearchForm.propTypes = {
    setSearchParams: PropType.func.isRequired,
    loading: PropType.bool.isRequired,
};

export default SearchForm;
