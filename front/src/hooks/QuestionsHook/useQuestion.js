
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { selectQuestionByIdService } from '../../services/questionService';

const useQuestion = (question_id, token) => {
    const [question, setQuestion] = useState(null);
    const [loading, setLoading] = useState(
        Boolean(question_id && question_id !== 'undefined')
    );

    useEffect(() => {
        if (!question_id || question_id === 'undefined') {
            setQuestion(null);
            setLoading(false);
            return;
        }

        let isCancelled = false;

        const fetchQuestion = async () => {
            try {
                setQuestion(null);
                setLoading(true);
                const fetchedQuestion = await selectQuestionByIdService(
                    question_id,
                    token
                );

                if (!isCancelled) {
                    setQuestion(fetchedQuestion ?? null);
                }
            } catch (err) {
                if (!isCancelled) {
                    setQuestion(null);
                    toast.error(err.message);
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        };

        fetchQuestion();

        return () => {
            isCancelled = true;
        };
    }, [question_id, token]);

    return { question, loading };
};

export default useQuestion;
