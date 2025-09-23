import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CircularProgress from "@mui/material/CircularProgress";
import styled from "styled-components";
import { fetchMAUData } from '../../apis/microservice'; // Import the function to fetch MAU data

const Container = styled.div`
    padding: 20px;
    width:100%;
    background-color:rgb(255, 255, 255);
    border-radius: 25px;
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

const MAULineChart = () => {
    const [mauData, setMauData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchMAUData();
                setMauData(data.reverse());
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching MAU data:', error);
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <CustomTooltipContainer>
                    <p className="intro" fill="#8884d8">{`MAU: ${payload[0].value}`}</p>
                </CustomTooltipContainer>
            );
        }

        return null;
    };

    return (
        <Container>
            <Title>Monthly Active Users By Month</Title>
            {isLoading ? (
                <LoaderContainer>
                    <CircularProgress />
                </LoaderContainer>
            ) : (
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={mauData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} />
                        <Line type="monotone" dataKey="mau" stroke="#ff8042" activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </Container>
    );
};

export default MAULineChart;