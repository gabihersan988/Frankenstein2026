import PropTypes from 'prop-types';

const Loading = ({ label = 'Cargando...' }) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 py-6"
        >
            <div className="w-9 h-9 rounded-full border-2 border-zinc-800 border-t-[#829821] animate-spin" />
            {label && <span className="text-xs font-medium text-zinc-400">{label}</span>}
        </div>
    );
};

Loading.propTypes = {
    label: PropTypes.string,
};

export default Loading;
