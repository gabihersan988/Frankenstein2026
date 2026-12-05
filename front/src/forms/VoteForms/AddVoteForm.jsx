import PropType from 'prop-types';
import toast from 'react-hot-toast';
import Stars from '../../components/Star/Star';
import { useEffect, useRef, useState } from 'react';

const normalizeVotes = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? num : 0;
};

const AddVoteForm = ({
    insertResponseVotesService,
    addResponseVote,
    votes,
    response_id,
    user,
    token,
}) => {
    const [votesAvg, setVotesAvg] = useState(() => normalizeVotes(votes));
    const [submitting, setSubmitting] = useState(false);
    const submittingRef = useRef(false);

    useEffect(() => {
        setVotesAvg(normalizeVotes(votes));
    }, [votes]);

    const isDisabled = !user || !token || submitting;

    const handleAddVote = async (vote) => {
        if (!user || !token || submittingRef.current) return;

        try {
            submittingRef.current = true;
            setSubmitting(true);
            const newVotesAvg = await insertResponseVotesService(
                vote,
                response_id,
                token
            );
            const normalizedVotes = normalizeVotes(newVotesAvg);
            addResponseVote?.(response_id, normalizedVotes);
            setVotesAvg(normalizedVotes);
        } catch (err) {
            toast.error(err.message);
        } finally {
            submittingRef.current = false;
            setSubmitting(false);
        }
    };

    return (
        <div>
            <Stars
                votesAvg={votesAvg}
                handleAddVote={handleAddVote}
                disabled={isDisabled}
            />
        </div>
    );
};

AddVoteForm.propTypes = {
    insertResponseVotesService: PropType.func.isRequired,
    addResponseVote: PropType.func,
    votes: PropType.oneOfType([PropType.number, PropType.string]),
    response_id: PropType.number.isRequired,
    user: PropType.object,
    token: PropType.string,
};

export default AddVoteForm;
