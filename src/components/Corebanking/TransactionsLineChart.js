import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import styled from "styled-components";
import { Box } from "@mui/material";

const Title = styled.h2`
  text-align: center;
  color: #333;
  margin-bottom: 20px;
`;

const TransactionsLineChart = ({ lineData }) => (
    <Box sx={{ background: "#f7faff", borderRadius: 3, p: 3 }}>
        <Title>Transactions Trend (Last 7 Days)</Title>
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={lineData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="POS" stroke="#0088FE" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="SADAD" stroke="#00C49F" />
                <Line type="monotone" dataKey="ECOM" stroke="#FFBB28" />
            </LineChart>
        </ResponsiveContainer>
    </Box>
);

export default TransactionsLineChart;
