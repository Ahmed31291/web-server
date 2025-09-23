import React, { useState, useEffect } from 'react';
import {
  Typography,
  Grid,
  Box,
  CircularProgress
} from '@mui/material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ReactComponent as SARIcon } from '../../assets/Icons/Saudi_Riyal_Symbol.svg';
import styled from 'styled-components';

const API_URL = process.env.REACT_APP_API_URL || 'http://10.109.34.10:5000';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 1) 0%,
    rgba(136, 146, 156, 0.41) 100%
  );
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  border: 3px solid rgba(25, 118, 210, 0.2);
  padding: 40px;
  margin: 40px 0 0 20px;
`;

const Header = styled.h1`
  color: #000000ff;
  margin: 0 0 8px 0;
  font-size: 32px;
  text-align: center;
  font-weight: 700;
  letter-spacing: -0.5px;
  position: relative;
  padding-bottom: 24px;

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: linear-gradient(
      90deg,
      #049fffff 0%,
      rgba(255, 146, 4, 0.44) 100%
    );
    border-radius: 5px;
  }
`;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  backdrop-filter: blur(8px);
`;

// —— Styled wrappers imported from TransactionsTable style ——
const TableBox = styled(Box)`
  background: #f7faff;
  border-radius: 12px;
  padding: 24px;
`;

const Title = styled.h2`
  text-align: center;
  color: #1976d2;          /* changed to a blue shade */
  margin-bottom: 20px;
`;
// ————————————————————————————————

const TransferDashboard = () => {
  const [summaryData, setSummaryData] = useState([]);
  const [allTimeData, setAllTimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatNumber = (num) => new Intl.NumberFormat().format(num);
  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-SA', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const summaryResp = await fetch(`${API_URL}/api/microservice/transfers-summary`);
        if (!summaryResp.ok) throw new Error(`Status ${summaryResp.status}`);
        const summaryJson = await summaryResp.json();

        const allTimeResp = await fetch(`${API_URL}/api/microservice/transfers-summary-all-time`);
        if (!allTimeResp.ok) throw new Error(`Status ${allTimeResp.status}`);
        const allTimeJson = await allTimeResp.json();

        setSummaryData(summaryJson);
        setAllTimeData(allTimeJson);
        setError(null);
      } catch {
        setError('Failed to load transfer data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const id = setInterval(fetchData, 60 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const prepareChartData = (data) => {
    const grouped = {};
    data.forEach((item) => {
      const dir = item.direction;
      if (!grouped[dir]) {
        grouped[dir] = { direction: dir, transaction_count: 0, total_amount: 0, items: [] };
      }
      grouped[dir].transaction_count += item.transaction_count;
      grouped[dir].total_amount += item.total_amount;
      grouped[dir].items.push(item);
    });
    return Object.values(grouped);
  };

  const chartData = prepareChartData(summaryData);
  const colors = { IN: '#4caf50', OUT: '#f44336', BOTH: '#2196f3' };

  if (loading)
    return (
      <LoaderContainer>
        <CircularProgress />
      </LoaderContainer>
    );
  if (error)
    return (
      <LoaderContainer>
        <Typography color="error">{error}</Typography>
      </LoaderContainer>
    );

  const labelMapping = {
    ACTOAC: 'Nera to Nera',
    CROTOARB: 'Nera to ARB',
    EXSTOCRO: 'External to Nera',
    IPSIN: 'IPS Incoming',
    IPSOUT: 'IPS Outgoing'
  };

  return (
    <Container>
      <Header>Transfers Overview</Header>

      {/* —— SINGLE TITLE & SUMMARY CARDS —— */}
      <TableBox>
        <Title>Today's Transfer Summary</Title>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {chartData.map((group) => (
            <Grid item xs={12} sm={4} key={group.direction}>
              <Box
                sx={{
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
                }}
              >
                <Typography variant="subtitle2" color="textSecondary">
                  {group.direction === 'IN'
                    ? 'Incoming'
                    : group.direction === 'OUT'
                      ? 'Outgoing'
                      : 'Internal'}{' '}
                  Transfers
                </Typography>
                <Typography variant="h6">{formatNumber(group.transaction_count)} Transfers</Typography>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <SARIcon style={{ height: '1em', marginRight: 4 }} />
                  {formatCurrency(group.total_amount)}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </TableBox>

      {/* —— SINGLE TITLE & DETAILED CHARTS —— */}
      <TableBox>
        <Title>Transfer Details by Type</Title>
        <Grid container spacing={3}>
          {/* Count Distribution Pie */}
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
                borderLeft: '4px solid #1976d2',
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
                  color: '#1976d2',
                  borderBottom: '1px solid rgba(25, 118, 210, 0.2)',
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
                      labelLine={false}
                      dataKey="transaction_count"
                      nameKey={(entry) => labelMapping[entry.transaction_type_name] || entry.transaction_type_name}
                      label={({ transaction_count }) => formatNumber(transaction_count)}
                    >
                      {summaryData.map(entry => {
                        const key = entry.transaction_type_name;
                        const cmap = {
                          ACTOAC: '#5664d2',
                          CROTOARB: '#26a69a',
                          EXSTOCRO: '#ff9800',
                          IPSIN: '#e91e63',
                          IPSOUT: '#673ab7'
                        };
                        const defaultColors = [
                          '#5664d2', '#26a69a', '#ff9800', '#e91e63',
                          '#673ab7'
                        ];
                        const idx = summaryData.findIndex(i => i.transaction_type_name === key) % defaultColors.length;
                        return <Cell key={key} fill={cmap[key] || defaultColors[idx]} />;
                      })}
                    </Pie>
                    <Tooltip
                      formatter={(value, name, props) => [
                        formatNumber(value),
                        props.payload.transaction_type_description || props.payload.transaction_type_name
                      ]}
                      contentStyle={{
                        borderRadius: 8,
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        border: 'none',
                        padding: 10
                      }}
                    />
                    <Legend layout="vertical" align="right" verticalAlign="middle" />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Box>
          </Grid>

          {/* Amount Distribution Pie */}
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
                borderLeft: '4px solid #1976d2',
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
                  color: '#1976d2',
                  borderBottom: '1px solid rgba(25, 118, 210, 0.2)',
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
                      labelLine={false}
                      outerRadius={120}
                      dataKey="total_amount"
                      nameKey={(entry) => labelMapping[entry.transaction_type_name] || entry.transaction_type_name}
                      label={({ total_amount }) => `﷼${formatCurrency(total_amount)}`}
                    >
                      {summaryData.map(entry => {
                        const key = entry.transaction_type_name;
                        const cmap = {
                          ACTOAC: '#5664d2',
                          CROTOARB: '#26a69a',
                          EXSTOCRO: '#ff9800',
                          IPSIN: '#e91e63',
                          IPSOUT: '#673ab7'
                        };
                        const defaultColors = [
                          '#5664d2', '#26a69a', '#ff9800', '#e91e63',
                          '#673ab7'
                        ];
                        const idx = summaryData.findIndex(i => i.transaction_type_name === key) % defaultColors.length;
                        return <Cell key={key} fill={cmap[key] || defaultColors[idx]} />;
                      })}
                    </Pie>
                    <Tooltip
                      formatter={(value, name, props) => [
                        `﷼ ${formatCurrency(value)}`,
                        props.payload.transaction_type_description || props.payload.transaction_type_name
                      ]}
                      contentStyle={{
                        borderRadius: 8,
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        border: 'none',
                        padding: 10
                      }}
                    />
                    <Legend layout="vertical" align="right" verticalAlign="middle" />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </TableBox>
    </Container>
  );
};

export default TransferDashboard;
