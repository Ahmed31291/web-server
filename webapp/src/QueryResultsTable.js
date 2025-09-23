import React from 'react';

const QueryResultsTable = ({ queryResults }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Service Name</th>
          <th>Total Calls</th>
          <th>Success Calls</th>
          <th>Error 4XX Calls</th>
          <th>Error 5XX Calls</th>
          <th>Success Percentage</th>
          <th>Error 4XX Percentage</th>
          <th>Error 5XX Percentage</th>
          <th>Average Response Time (ms)</th>
        </tr>
      </thead>
      <tbody>
        {queryResults.map((result, index) => (
          <tr key={index}>
            <td>{result.SERVICE_NAME}</td>
            <td>{result.TOTAL_CALLS}</td>
            <td>{result.SUCCESS_CALLS}</td>
            <td>{result.ERROR_4XX_CALLS}</td>
            <td>{result.ERROR_5XX_CALLS}</td>
            <td>{result.SUCCESS_PERCENTAGE}%</td>
            <td>{result.ERROR_4XX_PERCENTAGE}%</td>
            <td>{result.ERROR_5XX_PERCENTAGE}%</td>
            <td>{result.AVG_RESPONSE_TIME_MS}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default QueryResultsTable;