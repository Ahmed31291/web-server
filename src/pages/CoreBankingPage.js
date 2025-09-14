import React, { useEffect, useState } from "react";
import Header from "../components/header";
import PieChartComponent from "../components/Corebanking/piechart";
import SuccessTransactionsDashboard from "../components/Corebanking/SuccessTransactionsDashboard";
import PayableStatus from "../components/Corebanking/PayableStatus";
import Box from '@mui/material/Box';
import { usePodsData } from '../hooks/CBHooks';
import PodTable from "../components/Corebanking/PodTable";
import ServicesStatusTable from "../components/Corebanking/ServicesStatusTable";
import ReversalStatusTable from "../components/Corebanking/ReversalStatusTable";
import TransferDashboard from "../components/Corebanking/TransferDashboard";
import InstanaImage from "../components/Corebanking/InstanaImage";
import CobStatusTable from "../components/Corebanking/CobStatusTable";
import OverviewDashboard from "../components/Corebanking/OverviewDashboard";
import ClearingStatus from "../components/Corebanking/ClearingStatus";

function CoreBankingPage() {
    const { pods, statusData } = usePodsData();
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <div>
            <Header title="Core Banking Health Status" />


            <div style={{ display: "flex", justifyContent: "space-around", marginBottom: "20px" }}>
                <div style={{ flex: 1, marginRight: "10px" }}>
                    <PieChartComponent data={statusData} />
                </div>
            </div>

            {/* /* Pod Table */}
            {pods && pods.length > 0 && (
                <Box
                    sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.33)",
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "20px",
                    }}
                >
                    <PodTable pods={pods} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                </Box>
            )}




            {/* Services Status Table */}
            <Box
                sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.33)",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px",
                    marginTop: "400px",
                }}
            >
                <ServicesStatusTable />
            </Box>


            {/* Instana Image */}
            <div style={{ marginBottom: "32px", marginTop: "40px" }}>
                <InstanaImage />
            </div>

            <Box
                sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.33)",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px",
                }}
            >
                <CobStatusTable />
            </Box>

            <div style={{ marginBottom: "32px", marginTop: "20px" }}>
                <OverviewDashboard />
            </div>

            {/* Success Transactions Dashboard (Line, Pie, Table) */}
            <div style={{ marginBottom: "32px", marginTop: "240px" }}>
                <SuccessTransactionsDashboard />
            </div>

            {/* Payable Status and Clearing Status side by side */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                    marginTop: "20px",
                    marginBottom: "20px",
                    width: "100%"
                }}
            >
                {/* Payable Status */}
                <Box
                    sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.33)",
                        borderRadius: "10px",
                        display: "flex",
                        minHeight: "300px"
                    }}
                >
                    <PayableStatus />
                </Box>

                {/* Clearing Status */}
                <Box
                    sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.33)",
                        borderRadius: "10px",
                        display: "flex",
                        minHeight: "300px"
                    }}
                >
                    <ClearingStatus />
                </Box>
            </Box>

            {/* Reversal Status Table */}
            <Box
                sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.33)",
                    borderRadius: "10px",
                    padding: "20px",
                    marginTop: "24px",
                    marginBottom: "20px",
                }}
            >
                <ReversalStatusTable />
            </Box>

            {/* Transfer Dashboard */}
            <div style={{ marginBottom: "32px", marginTop: "440px" }}>
                <TransferDashboard />
            </div>


        </div>
    );
}

export default CoreBankingPage;
