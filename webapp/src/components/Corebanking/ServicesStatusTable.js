import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress } from "@mui/material";
import styled from "styled-components";
import { useServicesStatus } from "../../hooks/useServicesStatus";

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
    padding: 20px;
`;

const ErrorMessage = styled.div`
    color: #ff0000;
    text-align: center;
    padding: 20px;
`;

const ServicesStatusTable = () => {
    const { services, loading, error } = useServicesStatus();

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
            <Title>Services Status</Title>
            <StyledTableContainer component={Paper}>
                <StyledTable>
                    <StyledTableHead>
                        <TableRow>
                            <TableCell>Server</TableCell>
                            <TableCell>Agent Status</TableCell>
                            <TableCell>Current Service</TableCell>
                            <TableCell>Last Contact</TableCell>
                            <TableCell>Reads</TableCell>
                            <TableCell>Writes</TableCell>
                            <TableCell>Executes</TableCell>
                            <TableCell>Memory</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </StyledTableHead>
                    <TableBody>
                        {services.map((service, index) => (
                            <StyledTableRow key={index}>
                                <TableCell>{service.SERVER}</TableCell>
                                <TableCell
                                    style={{
                                        color: service.AGENT_STATUS === "RUNNING" ? "green" : "#ff8042",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {service.AGENT_STATUS}
                                </TableCell>
                                <TableCell>{service.CURRENT_SERVICE}</TableCell>
                                <TableCell>{service.LAST_CONTACT}</TableCell>
                                <TableCell>{service.READS}</TableCell>
                                <TableCell>{service.WRITES}</TableCell>
                                <TableCell>{service.EXECUTES}</TableCell>
                                <TableCell>{service.MEMORY}</TableCell>
                                <TableCell
                                    style={{
                                        color: service.STATUS === "SUCCESS" ? "green" : "#ff8042",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {service.STATUS}
                                </TableCell>
                            </StyledTableRow>
                        ))}
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Container>
    );
};

export default ServicesStatusTable;
