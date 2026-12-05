import PropType from 'prop-types';

const Stars = ({ votesAvg = 0, handleAddVote, disabled = false }) => {
    const numericAvg = Number(votesAvg) || 0;
    const stars = [];

    for (let i = 1; i <= 5; i++) {
        const isFilled = i <= Math.round(numericAvg);
        const starPath = isFilled ? '/star-fill.svg' : '/star-empty.svg';
        const label = `Votar con ${i} estrella${i > 1 ? 's' : ''}`;

        stars.push(
            <button
                type="button"
                key={i}
                disabled={disabled}
                onClick={() => handleAddVote(i)}
                aria-label={label}
                aria-pressed={isFilled}
                title={label}
                className="group/star inline-flex items-center justify-center min-w-[44px] min-h-[44px] lg:min-w-[28px] lg:min-h-[28px] rounded-lg transition-colors duration-150 hover:bg-surface active:bg-brand-tint motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
            >
                <img
                    src={starPath}
                    alt=""
                    aria-hidden="true"
                    className={`w-5 h-5 object-contain transition-transform duration-150 ${
                        isFilled
                            ? 'opacity-100 motion-safe:group-hover/star:scale-110'
                            : 'opacity-70 group-hover/star:opacity-100 motion-safe:group-hover/star:scale-110'
                    }`}
                />
            </button>
        );
    }

    return (
        <div className="inline-flex flex-wrap items-center gap-2 min-w-0">
            <div
                role="group"
                aria-label="Valoración con estrellas"
                className="inline-flex items-center lg:gap-0.5"
            >
                {stars}
            </div>
            <span className="text-xs font-semibold text-ink-secondary tabular-nums whitespace-nowrap">
                {numericAvg > 0 ? `${numericAvg.toFixed(1)} / 5` : 'Sin votos'}
            </span>
        </div>
    );
};

Stars.propTypes = {
    votesAvg: PropType.oneOfType([PropType.number, PropType.string]),
    handleAddVote: PropType.func.isRequired,
    disabled: PropType.bool,
};

export default Stars;

