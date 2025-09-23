import { useState, useEffect } from "react";
import { fetchOverviewData } from "../apis/corebanking";

export const useOverview = () => {
    const [overview, setOverview] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchOverview = async () => {
            try {
                const data = await fetchOverviewData();
                if (isMounted) {
                    setOverview(Array.isArray(data) ? data : [data]);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err?.message || "Failed to load overview");
                    setLoading(false);
                }
            }
        };

        fetchOverview();

        const interval = setInterval(fetchOverview, 300000); // refresh every 5 minutes

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    return { overview, loading, error };
};
