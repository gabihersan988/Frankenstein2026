import PropTypes from 'prop-types';

const Loading = ({ label = 'Cargando...' }) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 py-6 px-4 text-center"
        >
            <div
                aria-hidden="true"
                className="w-9 h-9 rounded-full border-[3px] border-border-subtle border-t-brand-solid animate-spin motion-reduce:animate-none"
            />
            {label && (
                <span className="text-xs sm:text-sm font-medium text-ink-secondary">
                    {label}
                </span>
            )}
        </div>
    );
};

Loading.propTypes = {
    label: PropTypes.string,
};

export default Loading;
