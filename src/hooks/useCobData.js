import { useState, useEffect } from "react";
import { fetchCobData } from "../apis/corebanking";

export const useCobData = () => {
    const [cob, setCob] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const fetchCob = async () => {
            try {
                const data = await fetchCobData();
                if (isMounted) {
                    setCob(Array.isArray(data) ? data : []);
                    setLoading(false);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err?.message || "Failed to load COB status");
                    setLoading(false);
                }
            }
        };

        fetchCob();

        // Refresh every 5 minutes
        const interval = setInterval(fetchCob, 300000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    return { cob, loading, error };
};
