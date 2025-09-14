import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import styled from "styled-components";

const Container = styled.div`
    padding: 32px;
    background: linear-gradient(135deg, rgba(248, 250, 251, 0.41) 0%, rgba(136, 146, 156, 0.41) 100%);
    margin: 10px;   
    border-radius: 24px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
    border: 3px solid rgba(25, 118, 210, 0.2);
`;

const Title = styled.h2`
    text-align: center;
    color: #2D3748;
    margin: 0 0 4px 0;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.5px;
    position: relative;
    padding-bottom: 16px;
    
    &:after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 60px;
        height: 4px;
        background: linear-gradient(90deg, #1976d2 0%, rgba(25, 118, 210, 0.5) 100%);
        border-radius: 2px;
    }
`;

const COLORS = ["#FF8042", "#00C49F", "#FFBB28", "#0088FE"];

const PieChartComponent = ({ data }) => {
    return (
        <Container>
            <Title>Pod Status</Title>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => ` ${value} ${name}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </Container>
    );
};

export default PieChartComponent;