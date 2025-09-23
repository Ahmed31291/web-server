import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 20px;
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const StyledTableContainer = styled(TableContainer)`
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 20px;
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

const StyledTableCell = styled(TableCell)`
    font-weight: bold;
`;

const ROWS_PER_PAGE = 100; // Number of rows per page

const PodTable = ({ pods, currentPage }) => {
    const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
    const paginatedPods = Array.isArray(pods) ? pods.slice(startIndex, startIndex + ROWS_PER_PAGE) : [];
    const nonRunningPods = paginatedPods.filter(pod => pod.status !== "Running");

    // If all pods are running, render nothing
    if (nonRunningPods.length === 0) {
        return null;
    }

    return (
        <Container>
            <Title>Non-Running Pods</Title>
            <StyledTableContainer component={Paper}>
                <Table>
                    <StyledTableHead>
                        <TableRow>
                            <StyledTableCell>Pod Name</StyledTableCell>
                            <StyledTableCell>Status</StyledTableCell>
                            <StyledTableCell>Last Start Time</StyledTableCell>
                            <StyledTableCell>Reason</StyledTableCell>
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {nonRunningPods.map((pod, index) => (
                            <StyledTableRow key={index}>
                                <TableCell>{pod.name}</TableCell>
                                <TableCell
                                    style={{
                                        color: pod.status === "Running" ? "green" : "#ff8042",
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
                </Table>
            </StyledTableContainer>
        </Container>
    );
};

export default PodTable;