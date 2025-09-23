import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import styled from "styled-components";
import { Box } from "@mui/material";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value }) => {
    // Positioning calculations
    const radius = outerRadius * 1.4; // Increased distance from pie
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    // Adjust text anchor based on position
    const isRightSide = x > cx;
    const sin = Math.sin(-midAngle * RADIAN);
    const cos = Math.cos(-midAngle * RADIAN);

    // Skip labels for zero values
    if (value === 0) return null;

    return (
        <text
            x={x}
            y={y}
            fill={COLORS[index % COLORS.length]}
            textAnchor={isRightSide ? 'start' : 'end'}
            dominantBaseline="central"

            style={{ fontSize: '25px', fontWeight: '500' }}
        >
            {`${name}: ${value}`}
        </text>
    );
};

const ChartBox = styled(Box)`
  flex: 1;
  background: #f7faff;
  border-radius: 12px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  text-align: center;
  color: #333;
  margin-bottom: 20px;
`;

const LatestDayPieChart = ({ pieData }) => (
    <ChartBox>
        <Title>Latest Day Distribution</Title>
        <ResponsiveContainer width="100%" height={500}>
            <PieChart>
                <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    paddingAngle={2}
                    minAngle={15}
                    innerRadius={90}
                    outerRadius={140}
                    labelLine={false}
                    label={renderCustomizedLabel}
                >
                    {pieData.map((entry, idx) => (
                        <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
    </ChartBox>
);

export default LatestDayPieChart;
