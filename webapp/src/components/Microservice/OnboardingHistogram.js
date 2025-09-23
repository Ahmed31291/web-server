import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CircularProgress from "@mui/material/CircularProgress";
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

const CustomTooltipContainer = styled.div`
    background-color: #fff;
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const OnboardingHistogram = () => {
    const [onboardingData, setOnboardingData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_URL || 'http://10.109.34.10:5000'}/api/microservice/success-onboarded`)
            .then((res) => res.json())
            .then((data) => {
                setOnboardingData(data);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching onboarding data:", err);
                setIsLoading(false);
            });
    }, []);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <CustomTooltipContainer>
                    <p className="intro" fill="#ff523d">{`Customers: ${payload[0].value}`}</p>
                </CustomTooltipContainer>
            );
        }

        return null;
    };

    return (
        <Container>
            <Title>Successfully Onboarded Users Per Day</Title>
            {isLoading ? (
                <LoaderContainer>
                    <CircularProgress />
                </LoaderContainer>
            ) : (
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={onboardingData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="REGISTRATION_DAY" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="TOTAL_CUSTOMERS" stroke="#ff523d" />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </Container>
    );
};

export default OnboardingHistogram;