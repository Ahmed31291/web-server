import { useState, useEffect } from 'react';
import { fetchReversalTransactionsStatus } from '../apis/corebanking';

export const useReversalStatus = () => {
    const [reversals, setReversals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchReversalTransactionsStatus();
                if (data.message) {
                    // Handle case where there are no reversals
                    setReversals([]);
                } else {
                    setReversals(data);
                }
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { reversals, loading, error };
};
