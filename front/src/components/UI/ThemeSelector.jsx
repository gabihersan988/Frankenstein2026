import { useId } from 'react';
import PropTypes from 'prop-types';
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

const OPTIONS = [
    { value: 'light', label: 'Claro', Icon: FiSun },
    { value: 'dark', label: 'Oscuro', Icon: FiMoon },
    { value: 'system', label: 'Sistema', Icon: FiMonitor },
];

export const ThemeSelector = ({ compact = false }) => {
    const { theme, setTheme } = useTheme();
    const groupId = useId();

    return (
        <fieldset
            className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-elevated border border-border-subtle"
            aria-label="Seleccionar tema visual"
        >
            <legend className="sr-only">Seleccionar tema visual</legend>
            {OPTIONS.map(({ value, label, Icon }) => {
                const isSelected = theme === value;
                const inputId = `${groupId}-${value}`;
                return (
                    <label
                        key={value}
                        htmlFor={inputId}
                        title={`Tema: ${label}`}
                        className={`relative cursor-pointer select-none inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-colors border focus-within:outline-none focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-1 focus-within:ring-offset-surface ${
                            compact
                                ? 'px-2 xl:px-2.5 py-1 text-xs min-h-[44px] min-w-[44px] lg:min-h-[34px] lg:min-w-[34px]'
                                : 'px-3 py-2 text-xs min-h-[44px] min-w-[44px] flex-1'
                        } ${
                            isSelected
                                ? 'bg-surface text-ink-primary border-border-subtle shadow-sm'
                                : 'bg-transparent text-ink-secondary hover:text-ink-primary border-transparent'
                        }`}
                    >
                        <input
                            id={inputId}
                            type="radio"
                            name={`theme-${groupId}`}
                            value={value}
                            checked={isSelected}
                            onChange={() => setTheme(value)}
                            className="sr-only"
                        />
                        <Icon
                            size={compact ? 14 : 15}
                            aria-hidden="true"
                            className={`shrink-0 transition-colors ${
                                isSelected ? 'text-brand-text' : 'text-current'
                            }`}
                        />
                        <span className={compact ? 'sr-only xl:not-sr-only' : ''}>
                            {label}
                        </span>
                    </label>
                );
            })}
        </fieldset>
    );
};

ThemeSelector.propTypes = {
    compact: PropTypes.bool,
};
