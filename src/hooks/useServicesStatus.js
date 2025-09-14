import { useState, useEffect } from 'react';
import { fetchServicesStatusData } from '../apis/corebanking';

export const useServicesStatus = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await fetchServicesStatusData();
                setServices(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchServices();
        const interval = setInterval(fetchServices, 300000); // Refresh every 5 minutes

        return () => clearInterval(interval);
    }, []);

    return { services, loading, error };
};
