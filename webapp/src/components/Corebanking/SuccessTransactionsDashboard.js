import React from "react";
import { CircularProgress, Box } from "@mui/material";
import LatestDayPieChart from "./LatestDayPieChart";
import TransactionsTable from "./TransactionsTable";
import TransactionsLineChart from "./TransactionsLineChart";
import { useTransactionsData } from "../../hooks/useTransactionsData";
import styled from "styled-components";

const KIND_LABELS = ["POS", "SADAD", "ECOM"];

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
//   background: linear-gradient(135deg, rgba(23, 91, 146, 0.92) 0%, rgba(152, 186, 231, 1) 100%);
//   border-radius: 24px;
//   box-shadow: 0 8px 32px rgba(0,0,0,0.06);
  padding: 40px;
  margin: 40px 0 0 20px;
//   border: 1px solid rgba(255,129,66,0.2)
  
       background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(136, 146, 156, 0.41) 100%);
    border-radius: 24px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
    border: 3px solid rgba(25, 118, 210, 0.2);
;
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
    background: linear-gradient(90deg, #049fffff 0%, rgba(255, 146, 4, 0.44) 100%);
    border-radius: 5px;
  }
`;

const TopRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 40px;
  justify-content: space-between;
  padding: 20px 0;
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

const fetchData = async () => {
    const res = await fetch("/api/Corebanking/transactions/successful");
    return await res.json();
};

const SuccessTransactionsDashboard = () => {
    const { transactions: data, loading, error } = useTransactionsData();

    if (loading) {
        return <LoaderContainer><CircularProgress /></LoaderContainer>;
    }

    if (error) {
        return <LoaderContainer>Error loading transactions data: {error}</LoaderContainer>;
    }

    if (!data.length) {
        return <LoaderContainer>No data available</LoaderContainer>;
    }

    // Function to format date from "YYYYMMDD" to "MMM DD, YYYY"
    const formatDate = (dateStr) => {
        const year = dateStr.substring(0, 4);
        const month = dateStr.substring(4, 6);
        const day = dateStr.substring(6, 8);
        return new Date(year, month - 1, day).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    // Prepare data for line chart
    const lineData = data.slice().reverse().map((row) => ({
        day: formatDate(row.Date),
        POS: row.POS,
        SADAD: row.SADAD,
        ECOM: row.ECOM,
    }));

    // Prepare data for pie chart (latest day)
    const latest = data[0];
    const pieData = KIND_LABELS.map((kind) => ({
        name: kind,
        value: latest[kind],
    }));

    return (
        <Container>
            <Header>Transactions Overview</Header>
            <TopRow>
                <LatestDayPieChart pieData={pieData} />
                <TransactionsTable data={data} kindLabels={KIND_LABELS} />
            </TopRow>
            <TransactionsLineChart lineData={lineData} />
        </Container>
    );
};

export default SuccessTransactionsDashboard;
