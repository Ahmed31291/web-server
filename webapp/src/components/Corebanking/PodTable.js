import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    margin-top: 10px;
    margin-bottom: 40px;
    background: linear-gradient(135deg, rgba(248, 250, 251, 0.41) 0%, rgba(136, 146, 156, 0.41) 100%);
    border-radius: 24px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
    border: 3px solid rgba(25, 118, 210, 0.2);
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const StyledTableContainer = styled(TableContainer)`
    border-radius: 16px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 20px;
`;

const StyledTableHead = styled(TableHead)`
    background-color: #95b8e5;
    & th {
        color: #000000;
        font-weight: bold;
    }
`;
const StyledTable = styled(Table)`
    border-radius: 16px;
`;
const StyledTableRow = styled(TableRow)`
    &:nth-of-type(odd) {
        background-color: #f5f5f5;
    }
`;

const StyledTableCell = styled(TableCell)`
    font-weight: bold;
`;

const ROWS_PER_PAGE = 100; // Number of rows per page

const PodTable = ({ pods, currentPage }) => {
    const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
    const paginatedPods = Array.isArray(pods) ? pods.slice(startIndex, startIndex + ROWS_PER_PAGE) : [];
    const runningPods = paginatedPods.filter(pod => pod.status == "Running" || pod.status == "Succeeded");

    // If all pods are running, render nothing
    if (runningPods.length === 0) {
        return null;
    }

    return (
        <Container>
            <Title>Running Pods</Title>
            <StyledTableContainer component={Paper}>
                <StyledTable>
                    <StyledTableHead>
                        <TableRow>
                            <StyledTableCell>Pod Name</StyledTableCell>
                            <StyledTableCell>Status</StyledTableCell>
                            <StyledTableCell>Last Start Time</StyledTableCell>
                            <StyledTableCell>Reason</StyledTableCell>
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {runningPods.map((pod, index) => (
                            <StyledTableRow key={index}>
                                <TableCell>{pod.name}</TableCell>
                                <TableCell
                                    style={{
                                        color: pod.status === "Running" ? "green" : pod.status === "Succeeded" ? "#ff8042" : "red",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {pod.status}
                                </TableCell>
                                <TableCell>{pod.startTime}</TableCell>
                                <TableCell>{pod.reason}</TableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Container>
    );
};

export default PodTable;