import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box } from "@mui/material";
import styled from "styled-components";

const TableBox = styled(Box)`
  flex: 1.2;
  background: #f7faff;
  border-radius: 12px;
  padding: 24px;
`;

const Title = styled.h2`
  text-align: center;
  color: #333;
  margin-bottom: 20px;
`;

const StyledTableHead = styled(TableHead)`
    background-color: #95b8e5;
    & th {
        color: #080707ff;
        font-weight: bold;
    }
`;


const TransactionsTable = ({ data, kindLabels }) => (
    <TableBox>
        <Title>Transactions Table (Last 7 Days)</Title>
        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
            <Table>
                <StyledTableHead>
                    <TableRow>
                        <TableCell>Date</TableCell>
                        {kindLabels.map((kind) => (
                            <TableCell key={kind}>{kind}</TableCell>
                        ))}
                    </TableRow>
                </StyledTableHead>
                <TableBody>
                    {data.map((row) => {
                        const formattedDate = new Date(
                            row.Date.substring(0, 4),
                            parseInt(row.Date.substring(4, 6)) - 1,
                            row.Date.substring(6, 8)
                        ).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                        });
                        return (
                            <TableRow key={row.Date}>
                                <TableCell>{formattedDate}</TableCell>
                                {kindLabels.map((kind) => (
                                    <TableCell key={kind}>{row[kind]}</TableCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    </TableBox>
);

export default TransactionsTable;
