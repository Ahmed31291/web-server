import React from "react";
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress
} from "@mui/material";
import styled from "styled-components";
import { useCobData } from "../../hooks/useCobData";

const Container = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, rgba(248, 250, 251, 0.41) 0%, rgba(136, 146, 156, 0.41) 100%);
  border-radius: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
  margin-bottom: 60px;
  border: 3px solid rgba(25, 118, 210, 0.2);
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
  padding: 40px;
`;

const ErrorMessage = styled.div`
  color: #ff0000;
  text-align: center;
  padding: 20px;
  font-weight: 600;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 20px;
  color: #555;
`;

const CobStatusTable = () => {
    const { cob, loading, error } = useCobData();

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

    return (
        <Container>
            <Title>COB Status</Title>
            <StyledTableContainer component={Paper}>
                <StyledTable>
                    <StyledTableHead>
                        <TableRow>
                            <TableCell>Pre COB Date</TableCell>
                            <TableCell>Start Time</TableCell>
                            <TableCell>End Time</TableCell>
                            <TableCell>Elapsed Time</TableCell>
                            <TableCell>Post COB Date</TableCell>
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {cob.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5}>
                                    <EmptyState>No COB runs found</EmptyState>
                                </TableCell>
                            </TableRow>
                        ) : (
                            cob.map((row, idx) => (
                                <StyledTableRow key={idx}>
                                    <TableCell>{row.PRE_COB_DATE}</TableCell>
                                    <TableCell>{row.START_TIME}</TableCell>
                                    <TableCell>{row.END_TIME}</TableCell>
                                    <TableCell>{row.ELAPSED_TIME}</TableCell>
                                    <TableCell>{row.POST_COB_DATE}</TableCell>
                                </StyledTableRow>
                            ))
                        )}
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Container>
    );
};

export default CobStatusTable;
