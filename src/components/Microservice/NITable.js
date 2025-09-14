import React, { useEffect, useState } from "react";
import { CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import styled from "styled-components";

const Container = styled.div`
    padding: 31px;
    background-color:rgb(255, 255, 255);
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

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
`;

const StyledTableContainer = styled(TableContainer)`
    border-radius: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const StyledTableHead = styled(TableHead)`
    background-color: #1976d2;
    & th {
        color: #fff;
        font-weight: bold;
    }
`;

const StyledTableRow = styled(TableRow)`
    &:nth-of-type(odd) {
        background-color: #f5f5f5;
    }
`;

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

    return (
        <Container>
            <Title>Transactions Detailed</Title>
            {isLoading ? (
                <LoaderContainer>
                    <CircularProgress />
                </LoaderContainer>
            ) : (
                <StyledTableContainer component={Paper}>
                    <Table>
                        <StyledTableHead>
                            <TableRow>
                                <TableCell>Scheme</TableCell>
                                <TableCell>Channel</TableCell>
                                <TableCell>Success Count</TableCell>
                                <TableCell>Business Failure Count</TableCell>
                                <TableCell>Technical Failure Count</TableCell>
                                <TableCell>Failure Rate Percentage</TableCell>
                            </TableRow>
                        </StyledTableHead>
                        <TableBody>
                            {niQueryResults.map((result, index) => (
                                <StyledTableRow key={index}>
                                    <TableCell>{result.SCHEME}</TableCell>
                                    <TableCell>{result.CHANNEL}</TableCell>
                                    <TableCell>{result.SUCCESS_COUNT}</TableCell>
                                    <TableCell>{result.BUSINESS_FAILURE_COUNT}</TableCell>
                                    <TableCell>{result.TECHNICAL_FAILURE_COUNT}</TableCell>
                                    <TableCell>{result.FAILURE_RATE_PERCENTAGE}%</TableCell>
                                </StyledTableRow>
                            ))}
                        </TableBody>
                    </Table>
                </StyledTableContainer>
            )}
        </Container>
    );
}

export default NIQueryResults;