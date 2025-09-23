import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styled from 'styled-components';

const Container = styled.div`
    padding: 20px;
    background-color: rgb(255, 255, 255);
    margin-top: 20px;   
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const COLORS = ['#00C49F', '#FFBB28', '#FF0000']; // Green for 200s, Orange for 400s, Red for 500s

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const { name, value, percentage } = payload[0].payload;
        return (
            <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
                <p>{`${name}: ${value} (${percentage}%)`}</p>
            </div>
        );
    }
    return null;
};

const ResponseCodePieChart = ({ data }) => {
    // Filter out entries with a value of 0
    const filteredData = data.filter(entry => entry.value !== 0);

    return (
        <Container>
            <Title>Response Code Distribution</Title>
            <ResponsiveContainer width="100%" height={300} style={{ margin: "0 auto" }}>
                <PieChart>
                    <Pie
                        data={filteredData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percentage }) => `${name}: ${percentage}%`}
                        paddingAngle={3}
                        minAngle={3}
                    >
                        {filteredData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </Container>
    );
};

export default ResponseCodePieChart;