import { useState, useEffect } from 'react';
import { fetchTransactionsData } from '../apis/corebanking';

export const useTransactionsData = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchTransactionsData();
                if (Array.isArray(data)) {
                    setTransactions(data);
                } else {
                    setError("Fetched data is not an array");
                    setTransactions([]);
                }
            } catch (err) {
                console.error("Error fetching transactions:", err);
                setError(err.message);
                setTransactions([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        // Set up auto-refresh every minute
        const intervalId = setInterval(fetchData,  60000); 
        return () => clearInterval(intervalId);
    }, []);

    return { transactions, loading, error };
};
