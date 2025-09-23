import React, { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    background-color: rgb(255, 255, 255);
    margin-top: 20px;   
    margin-bottom: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const COLORS = {
    "VISA": "#0056a3", // VISA color
    "MADA": "#82bc00"  // MADA color
};

const API_URL = process.env.REACT_APP_API_URL || 'http://10.109.34.10:5000';

function NIQueryResults() {
    const [niQueryResults, setNiQueryResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchNIQueryResults = () => {
        setIsLoading(true);
        fetch(`${API_URL}/api/microservice/ni-query-results`)
            .then((res) => res.json())
            .then((data) => {
                console.log("Fetched NI query results:", data); // Debugging line
                if (Array.isArray(data)) {
                    setNiQueryResults(data);
                } else {
                    console.error("Fetched NI query results are not an array:", data);
                    setNiQueryResults([]);
                }
            })
            .catch((err) => {
                console.error("Error fetching NI query results:", err);
                setNiQueryResults([]);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    useEffect(() => {
        fetchNIQueryResults();
    }, []);

    const schemeData = niQueryResults.reduce((acc, result) => {
        acc[result.SCHEME] = (acc[result.SCHEME] || 0) + result.SUCCESS_COUNT + result.BUSINESS_FAILURE_COUNT + result.TECHNICAL_FAILURE_COUNT;
        return acc;
    }, {});

    const channelData = niQueryResults.reduce((acc, result) => {
        acc[result.CHANNEL] = (acc[result.CHANNEL] || 0) + result.SUCCESS_COUNT + result.BUSINESS_FAILURE_COUNT + result.TECHNICAL_FAILURE_COUNT;
        return acc;
    }, {});

    const schemeChartData = Object.keys(schemeData).map((key) => ({
        name: key,
        value: schemeData[key],
    }));

    const channelChartData = Object.keys(channelData).map((key) => ({
        name: key,
        value: channelData[key],
    }));

    const totalTransactions = niQueryResults.reduce((acc, result) => acc + result.SUCCESS_COUNT + result.BUSINESS_FAILURE_COUNT + result.TECHNICAL_FAILURE_COUNT, 0);
    const labelThreshold = 0.05; // 5% threshold

    const getRandomColor = (() => {
        const accessibleColors = ['#2B303A', '#D64933', '#F17300'];
        let usedColors = [];

        return () => {
            if (usedColors.length === accessibleColors.length) {
                usedColors = [];
            }

            let color;
            do {
                color = accessibleColors[Math.floor(Math.random() * accessibleColors.length)];
            } while (usedColors.includes(color));

            usedColors.push(color);
            return color;
        };
    })();

    return (
        <div>
            {isLoading ? (
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "20px" }}>
                    <CircularProgress />
                </div>
            ) : (
                <Container>
                    <Title>Today's Transactions</Title>
                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart>
                            <Pie
                                data={schemeChartData}
                                cx="50%"
                                cy="50%"
                                outerRadius={95} // Adjust outer radius for size
                                fill="#8884d8"
                                paddingAngle={1}
                                minAngle={3}
                                dataKey="value"
                                nameKey="name"
                                startAngle={90} // Split vertically
                                endAngle={-270} // Split vertically
                            >
                                {schemeChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name.toUpperCase()] || getRandomColor()} />
                                ))}
                            </Pie>
                            <Pie
                                data={channelChartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={130} // Adjust inner radius for size
                                outerRadius={160} // Adjust outer radius for size
                                fill="#82ca9d"
                                dataKey="value"
                                nameKey="name"
                                labelLine={false}
                                label={({ name, value }) => {
                                    const percentage = (value / totalTransactions) * 100;
                                    return percentage > labelThreshold * 100 ? `${name}: ${value}` : '';
                                }}
                                startAngle={90} // Split vertically
                                endAngle={-270} // Split vertically
                            >
                                {channelChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={getRandomColor()} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend layout="vertical" align="left" verticalAlign="middle" />
                        </PieChart>
                    </ResponsiveContainer>
                </Container>
            )}
        </div>
    );
}

export default NIQueryResults;