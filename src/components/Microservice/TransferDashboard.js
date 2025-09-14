import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Grid, Box, CircularProgress } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { ReactComponent as SARIcon } from '../../assets/Icons/Saudi_Riyal_Symbol.svg';

// Add the API_URL constant to match your other components
const API_URL = process.env.REACT_APP_API_URL || 'http://10.109.34.10:5000';

const TransferDashboard = () => {
  const [summaryData, setSummaryData] = useState([]);
  const [allTimeData, setAllTimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-SA', {
      style: 'decimal', // Change from 'currency' to 'decimal'
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount); // We'll add the SAR symbol separately
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Update fetch to use API_URL like in NITable.js
        const summaryResponse = await fetch(`${API_URL}/api/microservice/transfers-summary`);
        if (!summaryResponse.ok) {
          throw new Error(`HTTP error! Status: ${summaryResponse.status}`);
        }
        const summaryData = await summaryResponse.json();
        console.log("Fetched transfer summary data:", summaryData); // Debugging line

        const allTimeResponse = await fetch(`${API_URL}/api/microservice/transfers-summary-all-time`);
        if (!allTimeResponse.ok) {
          throw new Error(`HTTP error! Status: ${allTimeResponse.status}`);
        }
        const allTimeData = await allTimeResponse.json();
        console.log("Fetched all-time transfer data:", allTimeData); // Debugging line

        // Process the data
        setSummaryData(summaryData);
        setAllTimeData(allTimeData);
        setError(null);
      } catch (err) {
        console.error('Error fetching transfer data:', err);
        setError('Failed to load transfer data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Refresh data every hour
    const intervalId = setInterval(fetchData, 60 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  // Prepare data for the stacked area chart
  const prepareChartData = (data) => {
    // Group by direction and transaction_type_name
    const groupedData = {};

    data.forEach(item => {
      const direction = item.direction;
      if (!groupedData[direction]) {
        groupedData[direction] = {
          direction,
          transaction_count: 0,
          total_amount: 0,
          items: []
        };
      }

      groupedData[direction].transaction_count += item.transaction_count;
      groupedData[direction].total_amount += item.total_amount;
      groupedData[direction].items.push(item);
    });

    return Object.values(groupedData);
  };

  const chartData = prepareChartData(summaryData);

  // Custom colors for the chart
  const colors = {
    IN: '#4caf50',  // Green for incoming
    OUT: '#f44336', // Red for outgoing
    BOTH: '#2196f3' // Blue for internal/both
  };

  // Component for currency with SAR icon
  const CurrencyDisplay = ({ amount }) => (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <SARIcon style={{ height: '1em', width: 'auto', marginRight: '4px' }} />
      <span>{formatCurrency(amount)}</span>
    </Box>
  );

  if (loading) {
    return (
      <Card sx={{ minHeight: 400, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress />
      </Card>
    );
  }

  if (error) {
    return (
      <Card sx={{ minHeight: 400, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Card>
    );
  }

  return (
    <Card sx={{
      minHeight: 400,
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }}>
      <CardContent>

        {/* Today's Transaction Summary */}
        <Box
          sx={{
            mt: 4,
            mb: 3,
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
              fontWeight: 600,
              color: '#ffffff',
              padding: '12px 16px',
              backgroundColor: '#ff7d00', // Bright orange background
              borderRadius: '20px',
              display: 'flex',
              justifyContent: 'center', // Center the content horizontally
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(255, 125, 0, 0.3)', // Orange-tinted shadow
              '&::before': {
                content: '""',
                display: 'block',
                width: '24px',
                height: '24px',
                marginRight: '12px',
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%23ffffff\'%3E%3Cpath d=\'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z\'/%3E%3C/svg%3E")',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain'
              }
            }}
          >
            Today's Transfer Summary
          </Typography>
          <Box
            sx={{
              width: '100%',
              height: '3px',
              background: 'linear-gradient(90deg,rgba(255, 0, 0, 0) 0%, rgba(255, 125, 0, 0) 100%)'
            }}
          />
        </Box>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {chartData.map((group) => (
            <Grid item xs={12} sm={4} key={group.direction}>
              <Box sx={{
                p: 2.5,
                bgcolor: 'background.paper',
                borderRadius: '14px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                border: `1px solid ${colors[group.direction] || '#e0e0e0'}`,
                borderLeft: `6px solid ${colors[group.direction] || '#9e9e9e'}`,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)'
                }
              }}>
                <Typography variant="subtitle2" color="textSecondary">
                  {group.direction === 'IN' ? 'Incoming' :
                    group.direction === 'OUT' ? 'Outgoing' : 'Internal'} Transfers
                </Typography>
                <Typography variant="h6" component="div">
                  {formatNumber(group.transaction_count)} Transfers
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center' }}>
                  <SARIcon style={{ height: '1em', width: 'auto', marginRight: '4px' }} />
                  {formatCurrency(group.total_amount)}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Chart section - with dual pie charts for counts and amounts in styled containers */}
        <Box sx={{
          mt: 4,
          p: 3,
          bgcolor: 'rgba(255, 125, 0, 0.08)',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(255, 125, 0, 0.1)',
          border: '1px solid rgba(255, 125, 0, 0.2)'
        }}>
          <Typography
            variant="h6"
            component="h2"
            sx={{
              textAlign: 'center',
              color: '#ff7d00',
              mb: 3,
              fontWeight: 600,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              '&::before': {
                content: '""',
                display: 'block',
                width: '20px',
                height: '20px',
                marginRight: '10px',
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'%23ff7d00\'%3E%3Cpath d=\'M11 2v20c-5.1-5-9-7.4-9-11.5 0-3.1 2.5-5.5 5.5-5.5 1.2 0 2.4.5 3.5 1.3V2zm2 0v5.3c1.1-.8 2.3-1.3 3.5-1.3 3 0 5.5 2.4 5.5 5.5 0 4.1-3.9 6.5-9 11.5V2z\'/%3E%3C/svg%3E")',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain'
              }
            }}
          >
            Transfer Details by Type
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  bgcolor: 'background.paper',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                  p: 2,
                  height: '420px',
                  display: 'flex',
                  flexDirection: 'column',
                  borderLeft: '4px solid #ff7d00',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)'
                  }
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    mb: 2,
                    textAlign: 'center',
                    fontWeight: 600,
                    color: '#ff7d00',
                    borderBottom: '1px solid rgba(255, 125, 0, 0.2)',
                    paddingBottom: 1
                  }}
                >
                  Transfer Count Distribution
                </Typography>
                <Box sx={{ flexGrow: 1 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={summaryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        fill="#8884d8"
                        paddingAngle={1}
                        minAngle={3}
                        dataKey="transaction_count"
                        nameKey={(entry) => entry.transaction_type_description || entry.transaction_type_name}
                        label={({ name, transaction_count }) => {
                          // Show labels for all segments, not just those above 5%
                          return `${formatNumber(transaction_count)}`;
                        }}
                        labelLine={true}
                      >
                        {summaryData.map((entry) => {
                          // Use entry.transaction_type_name as a consistent key for color mapping
                          const typeKey = entry.transaction_type_name;
                          const colorMap = {
                            'INCOMING_LOCAL_TRANSFER': '#5664d2',
                            'OUTGOING_LOCAL_TRANSFER': '#26a69a',
                            'INCOMING_INTERNATIONAL_TRANSFER': '#ff9800',
                            'OUTGOING_INTERNATIONAL_TRANSFER': '#e91e63',
                            'INTERNAL_TRANSFER': '#673ab7',
                            'BULK_PAYMENT': '#2196f3',
                            'PAYROLL': '#4caf50',
                            'STANDING_ORDER': '#ff5722'
                          };
                          // Default colors if the type is not in our map
                          const defaultColors = ['#5664d2', '#26a69a', '#ff9800', '#e91e63', '#673ab7', '#2196f3', '#4caf50', '#ff5722'];
                          return <Cell key={`cell-count-${typeKey}`} fill={colorMap[typeKey] || defaultColors[summaryData.findIndex(item => item.transaction_type_name === typeKey) % defaultColors.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        formatter={(value, name, props) => [
                          formatNumber(value),
                          props.payload.transaction_type_description || props.payload.transaction_type_name
                        ]}
                        contentStyle={{
                          borderRadius: '8px',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                          border: 'none',
                          padding: '10px'
                        }}
                      />
                      <Legend layout="vertical" align="right" verticalAlign="middle" />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  bgcolor: 'background.paper',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)',
                  p: 2,
                  height: '420px',
                  display: 'flex',
                  flexDirection: 'column',
                  borderLeft: '4px solid #ff7d00',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)'
                  }
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    mb: 2,
                    textAlign: 'center',
                    fontWeight: 600,
                    color: '#ff7d00',
                    borderBottom: '1px solid rgba(255, 125, 0, 0.2)',
                    paddingBottom: 1
                  }}
                >
                  Transfer Amount Distribution
                </Typography>
                <Box sx={{ flexGrow: 1 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={summaryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={120}
                        fill="#82ca9d"
                        paddingAngle={1}
                        minAngle={3}
                        dataKey="total_amount"
                        nameKey={(entry) => entry.transaction_type_description || entry.transaction_type_name}
                        label={({ total_amount }) => {
                          // Show formatted currency values for all segments
                          return `﷼${formatCurrency(total_amount)}`;
                        }}
                        labelLine={true}
                      >
                        {summaryData.map((entry) => {
                          // Use entry.transaction_type_name as a consistent key for color mapping
                          // Using the SAME color mapping as the first chart
                          const typeKey = entry.transaction_type_name;
                          const colorMap = {
                            'INCOMING_LOCAL_TRANSFER': '#5664d2',
                            'OUTGOING_LOCAL_TRANSFER': '#26a69a',
                            'INCOMING_INTERNATIONAL_TRANSFER': '#ff9800',
                            'OUTGOING_INTERNATIONAL_TRANSFER': '#e91e63',
                            'INTERNAL_TRANSFER': '#673ab7',
                            'BULK_PAYMENT': '#2196f3',
                            'PAYROLL': '#4caf50',
                            'STANDING_ORDER': '#ff5722'
                          };
                          // Default colors if the type is not in our map
                          const defaultColors = ['#5664d2', '#26a69a', '#ff9800', '#e91e63', '#673ab7', '#2196f3', '#4caf50', '#ff5722'];
                          return <Cell key={`cell-amount-${typeKey}`} fill={colorMap[typeKey] || defaultColors[summaryData.findIndex(item => item.transaction_type_name === typeKey) % defaultColors.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        formatter={(value, name, props) => [
                          `﷼ ${formatCurrency(value)}`,
                          props.payload.transaction_type_description || props.payload.transaction_type_name
                        ]}
                        contentStyle={{
                          borderRadius: '8px',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                          border: 'none',
                          padding: '10px'
                        }}
                      />
                      <Legend layout="vertical" align="right" verticalAlign="middle" />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TransferDashboard;