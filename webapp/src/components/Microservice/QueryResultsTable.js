import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TableSortLabel, LinearProgress } from "@mui/material";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    background-color: #f9f9f9;
    margin-top: 20px;
    margin-bottom: 40px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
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

const ROWS_PER_PAGE = 10; // Show only the top 10 results

const QueryResultsTable = ({ queryResults, queryCurrentPage, setQueryCurrentPage }) => {
    const [order, setOrder] = React.useState("asc");
    const [orderBy, setOrderBy] = React.useState("SUCCESS_PERCENTAGE");

    const handleSortRequest = (property) => {
        const isAsc = orderBy === property && order === "asc";
        setOrder(isAsc ? "desc" : "asc");
        setOrderBy(property);
    };

    const sortedQueryResults = Array.isArray(queryResults)
        ? queryResults.sort((a, b) => (order === "asc" ? a[orderBy] - b[orderBy] : b[orderBy] - a[orderBy]))
        : [];

    const paginatedQueryResults = sortedQueryResults.slice(0, ROWS_PER_PAGE); // Limit to top 10 results

    const getHeatmapColor = (value, isSuccess) => {
        const percentage = parseFloat(value);
        if (isSuccess) {
            return `rgba(255, ${Math.round((percentage / 100) * 255)}, ${Math.round((percentage / 100) * 255)}, 0.3)`; // Reduced alpha for green
        }
        return `rgba(${Math.round((percentage / 100) * 255)}, 50, 50, 0.6)`; // Keep red as is
    };

    return (
        <Container>
            <Title>Top Failing Services</Title>
            <StyledTableContainer component={Paper}>
                <Table>
                    <StyledTableHead>
                        <TableRow>
                            {["SERVICE_NAME", "TOTAL_CALLS", "SUCCESS_CALLS", "ERROR_4XX_CALLS", "ERROR_5XX_CALLS", "SUCCESS_PERCENTAGE", "ERROR_4XX_PERCENTAGE", "ERROR_5XX_PERCENTAGE", "AVG_RESPONSE_TIME_MS"].map((column) => (
                                <StyledTableCell key={column}>
                                    <TableSortLabel
                                        active={orderBy === column}
                                        direction={orderBy === column ? order : "asc"}
                                        onClick={() => handleSortRequest(column)}
                                    >
                                        {column.replace(/_/g, " ")}
                                    </TableSortLabel>
                                </StyledTableCell>
                            ))}
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {paginatedQueryResults.map((result, index) => (
                            <StyledTableRow key={index}>
                                <TableCell>{result.SERVICE_NAME}</TableCell>
                                <TableCell>{result.TOTAL_CALLS}</TableCell>
                                <TableCell>{result.SUCCESS_CALLS}</TableCell>
                                <TableCell>{result.ERROR_4XX_CALLS}</TableCell>
                                <TableCell>{result.ERROR_5XX_CALLS}</TableCell>
                                <TableCell style={{ backgroundColor: getHeatmapColor(result.SUCCESS_PERCENTAGE, true) }}>
                                    {parseFloat(result.SUCCESS_PERCENTAGE).toFixed(1)}%
                                </TableCell>
                                <TableCell>
                                    {parseFloat(result.ERROR_4XX_PERCENTAGE).toFixed(1)}%
                                </TableCell>
                                <TableCell>
                                    {parseFloat(result.ERROR_5XX_PERCENTAGE).toFixed(1)}%
                                </TableCell>
                                <TableCell>
                                    <LinearProgress variant="determinate" value={result.AVG_RESPONSE_TIME_MS / 50} />
                                    {Math.round(result.AVG_RESPONSE_TIME_MS)} ms
                                </TableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </Table>
            </StyledTableContainer>
        </Container>
    );
};

export default QueryResultsTable;
