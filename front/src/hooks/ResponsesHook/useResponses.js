import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { selectAllResponsesByQuestionIdService } from '../../services/responsesService';

const useResponses = (question_id, idResponse) => {
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!question_id || question_id === 'undefined') {
            setResponses([]);
            setLoading(false);
            return;
        }

        let isCancelled = false;

        const fetchResponses = async () => {
            try {
                setLoading(true);
                const fetchedResponses =
                    await selectAllResponsesByQuestionIdService(question_id);

                if (!isCancelled) {
                    setResponses(
                        Array.isArray(fetchedResponses) ? fetchedResponses : []
                    );
                }
            } catch (err) {
                if (!isCancelled) {
                    setResponses([]);
                    toast.error(err.message);
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        };

        fetchResponses();

        return () => {
            isCancelled = true;
        };
    }, [question_id, idResponse]);

    const addResponseVote = useCallback((responseId, votesAvg) => {
        setResponses((prev) =>
            Array.isArray(prev)
                ? prev.map((item) =>
                      Number(item.response_id) === Number(responseId)
                          ? { ...item, votes: votesAvg }
                          : item
                  )
                : prev
        );
    }, []);

    return { responses, loading, addResponseVote };
};

export default useResponses;
