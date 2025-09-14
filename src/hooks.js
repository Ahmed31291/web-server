import { useState, useEffect } from 'react';
import { fetchPodsData, fetchQueryResultsData } from './apis/microservice';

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

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 300000); // Refresh every 5 minutes

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return { pods, statusData };
};

export const useQueryResultsData = () => {
  const [queryResults, setQueryResults] = useState([]);
  const [responseCodeData, setResponseCodeData] = useState([]);
  const [isQueryLoading, setIsQueryLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsQueryLoading(true);
      try {
        const data = await fetchQueryResultsData();
        if (Array.isArray(data)) {
          setQueryResults(data);

          const totalCalls = data.reduce((acc, result) => acc + result.TOTAL_CALLS, 0);

          const responseCodeSummary = data.reduce((acc, result) => {
            acc["200s"] = (acc["200s"] || 0) + result.SUCCESS_CALLS;
            acc["400s"] = (acc["400s"] || 0) + result.ERROR_4XX_CALLS;
            acc["500s"] = (acc["500s"] || 0) + result.ERROR_5XX_CALLS;
            return acc;
          }, {});

          const responseCodeData = Object.keys(responseCodeSummary).map((key) => ({
            name: key,
            value: responseCodeSummary[key],
            percentage: ((responseCodeSummary[key] / totalCalls) * 100).toFixed(2),
          }));

          setResponseCodeData(responseCodeData);
        } else {
          console.error("Fetched query results are not an array:", data);
          setQueryResults([]);
        }
      } catch (err) {
        console.error("Error fetching query results:", err);
        setQueryResults([]);
      } finally {
        setIsQueryLoading(false);
      }
    };

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 300000); // Refresh every 5 minutes

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return { queryResults, responseCodeData, isQueryLoading };
};