import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Alert } from "@mui/material";
import styled from "styled-components";
import { useReversalStatus } from "../../hooks/useReversalStatus";

const Container = styled.div`
    padding: 40px;    
    background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(176, 189, 203, 0.41) 100%);
    border-radius: 24px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
    border: 3px solid rgba(25, 118, 210, 0.2);
    margin: 0;
    width: 100%;
    height: 100%;
    transition: all 0.3s ease;

    &:hover {
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
`;

const Title = styled.h2`
    text-align: center;
    color: #000000ff;
    margin-bottom: 20px;
`;

const StyledTableHead = styled(TableHead)`
    background: #95b8e5;
    & th {
        color: #080707ff;
        font-weight: bold;
    }
`;

const StyledTable = styled(Table)`
    border-radius: 16px;
    overflow: hidden;
`;

const StyledTableContainer = styled(TableContainer)`
    border-radius: 16px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 20px;
`;

const StyledTableRow = styled(TableRow)`
    &:nth-of-type(odd) {
        background-color: #f5f5f5;
    }
`;

const LoadingContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
`;

const ErrorMessage = styled.div`
    color: #ff0000;
    text-align: center;
    padding: 20px;
`;

const ReversalStatusTable = () => {
    const { reversals, loading, error } = useReversalStatus();

    if (loading) {
        return (
            <LoadingContainer>
                <CircularProgress />
            </LoadingContainer>
        );
    }

    if (error) {
        return <ErrorMessage>Error: {error}</ErrorMessage>;
    }

    if (!reversals || reversals.length === 0) {
        return (
            <Container>
                <Title>Reversal Transactions Status</Title>
                <Alert severity="info" style={{ marginTop: '20px', borderRadius: '20px' }}>
                    No reversals are found in the last 24 hours
                </Alert>
            </Container>
        );
    }

    return (
        <Container>
            <Title>Reversal Transactions Status</Title>
            <StyledTableContainer component={Paper}>
                <StyledTable>
                    <StyledTableHead>
                        <TableRow>
                            <TableCell>Scheme</TableCell>
                            <TableCell>Transaction Type</TableCell>
                            <TableCell>Reversal Status</TableCell>
                            <TableCell>Count</TableCell>
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {reversals.map((reversal, index) => (
                            <StyledTableRow key={index}>
                                <TableCell>{reversal.SCHEME}</TableCell>
                                <TableCell>{reversal.TRAN_TYPE}</TableCell>
                                <TableCell
                                    style={{
                                        color: reversal.reversal_status === "SUCCESS" ? "green" : "#ff8042",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {reversal.reversal_status}
                                </TableCell>
                                <TableCell>{reversal.count}</TableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Container>
    );
};

export default ReversalStatusTable;
