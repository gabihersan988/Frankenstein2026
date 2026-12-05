import { useState, useRef, useEffect, useId } from 'react';
import PropTypes from 'prop-types';
import { FiBriefcase, FiFolder, FiMessageSquare, FiSearch, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const { VITE_BASE_URL } = import.meta.env;

export const SearchBar = ({ className = 'w-48 sm:w-60 lg:w-72' }) => {
    const [input, setInput] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);
    const inputRef = useRef(null);
    const resultsId = useId();

    // Cerrar al hacer clic fuera o al pulsar Escape
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && isOpen) {
                setIsOpen(false);
                inputRef.current?.focus();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const fetchData = (value) => {
        fetch(`${VITE_BASE_URL}/search`)
            .then((response) => response.json())
            .then((json) => {
                const searchArray = json.search || [];
                let filteredResults = [];

                searchArray.forEach((searchItem) => {
                    // Filtrar proyectos
                    if (searchItem.projects) {
                        const filteredProjects = searchItem.projects.filter(
                            (project) =>
                                project.project_title
                                    ?.toLowerCase()
                                    .includes(value.toLowerCase())
                        );
                        filteredResults = filteredResults.concat(
                            filteredProjects.map((project) => ({
                                type: 'project',
                                ...project,
                            }))
                        );
                    }

                    // Filtrar preguntas
                    if (searchItem.questions) {
                        const filteredQuestions = searchItem.questions.filter(
                            (question) =>
                                question.question_title
                                    ?.toLowerCase()
                                    .includes(value.toLowerCase())
                        );
                        filteredResults = filteredResults.concat(
                            filteredQuestions.map((question) => ({
                                type: 'question',
                                ...question,
                            }))
                        );
                    }

                    // Filtrar compañías
                    if (searchItem.companies) {
                        const filteredCompanies = searchItem.companies.filter(
                            (company) =>
                                company.company_name
                                    ?.toLowerCase()
                                    .includes(value.toLowerCase())
                        );
                        filteredResults = filteredResults.concat(
                            filteredCompanies.map((company) => ({
                                type: 'company',
                                ...company,
                            }))
                        );
                    }
                });

                setResults(filteredResults);
                setIsOpen(true);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const handleChange = (value) => {
        setInput(value);
        if (value.trim()) {
            fetchData(value);
        } else {
            setResults([]);
            setIsOpen(false);
        }
    };

    const handleClear = () => {
        setInput('');
        setResults([]);
        setIsOpen(false);
        inputRef.current?.focus();
    };

    const showDropdown = Boolean(isOpen && input.trim());

    return (
        <div ref={containerRef} role="search" className={`relative ${className}`}>
            {/* Input contenedor */}
            <div className="group flex items-center gap-2 bg-elevated text-ink-primary border border-border-strong hover:border-ink-muted rounded-xl px-3 min-h-[44px] lg:min-h-[36px] focus-within:bg-surface focus-within:border-brand-solid focus-within:ring-2 focus-within:ring-focus transition-colors">
                <FiSearch
                    size={14}
                    aria-hidden="true"
                    className="text-ink-muted group-focus-within:text-brand-text shrink-0 transition-colors"
                />
                <input
                    ref={inputRef}
                    type="search"
                    aria-label="Buscar proyectos, preguntas y empresas"
                    aria-expanded={showDropdown}
                    aria-controls={showDropdown ? resultsId : undefined}
                    className="bg-transparent text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none w-full min-w-0 [&::-webkit-search-cancel-button]:hidden"
                    placeholder="Buscar proyectos, dudas..."
                    value={input}
                    onFocus={() => {
                        if (input.trim() && results.length > 0) setIsOpen(true);
                    }}
                    onChange={(e) => handleChange(e.target.value)}
                />
                {input && (
                    <button
                        type="button"
                        aria-label="Limpiar búsqueda"
                        onClick={handleClear}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] lg:min-w-[28px] lg:min-h-[28px] -mr-2 text-ink-muted hover:text-ink-primary rounded-lg text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <FiX size={14} aria-hidden="true" className="shrink-0" />
                    </button>
                )}
            </div>

            {/* Dropdown de resultados */}
            {showDropdown && (
                <div
                    id={resultsId}
                    role="region"
                    aria-label="Resultados de búsqueda"
                    aria-live="polite"
                    className="fk-dropdown absolute top-full left-0 sm:left-auto right-0 mt-2 w-full sm:w-80 z-50 max-h-80 overflow-y-auto animate-fadeIn"
                >
                    {results.length > 0 ? (
                        <div className="divide-y divide-border-subtle">
                            {results.map((result, index) => (
                                <div key={`${result.type}-${result.project_id || result.question_id || result.register_id || index}`}>
                                    {result.type === 'project' && (
                                        <Link
                                            to={`/project/${result.project_id}`}
                                            onClick={handleClear}
                                            className="flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] hover:bg-elevated transition-colors text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                                        >
                                            <span className="fk-badge-brand !px-2 !py-0.5 !rounded-md shrink-0">
                                                <FiFolder size={12} aria-hidden="true" />
                                                <span>Proyecto</span>
                                            </span>
                                            <span className="text-xs font-medium text-ink-primary group-hover:text-brand-text truncate transition-colors">
                                                {result.project_title}
                                            </span>
                                        </Link>
                                    )}

                                    {result.type === 'question' && (
                                        <Link
                                            to={`/question/${result.question_id}`}
                                            onClick={handleClear}
                                            className="flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] hover:bg-elevated transition-colors text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                                        >
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 bg-elevated text-status-info border border-border-subtle rounded-md shrink-0">
                                                <FiMessageSquare size={12} aria-hidden="true" />
                                                <span>Pregunta</span>
                                            </span>
                                            <span className="text-xs font-medium text-ink-primary group-hover:text-brand-text truncate transition-colors">
                                                {result.question_title}
                                            </span>
                                        </Link>
                                    )}

                                    {result.type === 'company' && (
                                        <Link
                                            to={
                                                result.register_id
                                                    ? `/profilepublic/${result.register_id}`
                                                    : '/community'
                                            }
                                            onClick={handleClear}
                                            className="flex items-center gap-2.5 px-3 py-2.5 min-h-[44px] hover:bg-elevated transition-colors text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                                        >
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 bg-elevated text-status-success border border-border-subtle rounded-md shrink-0">
                                                <FiBriefcase size={12} aria-hidden="true" />
                                                <span>Empresa</span>
                                            </span>
                                            <span className="text-xs font-medium text-ink-primary group-hover:text-brand-text truncate transition-colors">
                                                {result.company_name}
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 text-center text-xs text-ink-muted">
                            No se encontraron resultados para &quot;{input}&quot;
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

SearchBar.propTypes = {
    className: PropTypes.string,
};
