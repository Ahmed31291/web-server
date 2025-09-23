import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { CircularProgress } from "@mui/material";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    background-color: rgb(255, 255, 255);
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
`;

const COLORS = ["#FF8042", "#FFBB28", "#00C49F", "#0088FE", "#ff0000"];

const capitalizeFirstLetter = (string) => {
    if (typeof string !== 'string') {
        return '';
    }
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const { ONBOARDING_STATUS, STATUS_COUNT } = payload[0].payload;
        return (
            <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
                <p>{`${capitalizeFirstLetter(ONBOARDING_STATUS)}: ${STATUS_COUNT}`}</p>
            </div>
        );
    }
    return null;
};

const OnboardingStatus = () => {
    const [onboardingData, setOnboardingData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`${process.env.BACKEND_URL || 'http://10.109.34.10:5000'}/api/${process.env.MICROSERVICE_URL || 'microservice'}/onboarding-summary`)
            .then((res) => res.json())
            .then((data) => {
                // Ensure data is an array
                setOnboardingData(Array.isArray(data) ? data : []);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching onboarding status:", err);
                setIsLoading(false);
            });
    }, []);

    return (
        <Container>
            <Title>Onboarding During Last 7 Days</Title>
            {isLoading ? (
                <LoaderContainer>
                    <CircularProgress />
                </LoaderContainer>
            ) : (
                <ResponsiveContainer width="100%" height={400} style={{ margin: "0 auto" }}>
                    <PieChart>
                        <Pie
                            data={onboardingData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ ONBOARDING_STATUS, STATUS_COUNT }) => `${capitalizeFirstLetter(ONBOARDING_STATUS)}: ${STATUS_COUNT}`}
                            outerRadius={150}
                            fill="#8884d8"
                            paddingAngle={1}
                            minAngle={3}
                            dataKey="STATUS_COUNT"
                        >
                            {onboardingData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </Container>
    );
};

export default OnboardingStatus;