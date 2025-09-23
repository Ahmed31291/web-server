import { useState, useEffect } from 'react';
import { fetchPodsData } from '../apis/corebanking';

export const usePodsData = () => {
  const [pods, setPods] = useState([]);
  const [statusData, setStatusData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchPodsData();
        if (Array.isArray(data)) {
          setPods(data);

          const statusCounts = data.reduce((acc, pod) => {
            acc[pod.status] = (acc[pod.status] || 0) + 1;
            return acc;
          }, {});

          const chartData = Object.keys(statusCounts).map((key) => ({
            name: key,
            value: statusCounts[key],
          }));

          setStatusData(chartData);
        } else {
          console.error("Fetched data is not an array:", data);
        }
      } catch (err) {
        console.error("Error fetching pods:", err);
      }
    };

    fetchData();
  }, []);

  return { pods, statusData };
};
