import React, { useEffect, useState } from "react";
import Header from "../components/header";
import Box from '@mui/material/Box';

import ServicesStatusTable from "../components/Corebanking/ServicesStatusTable";

function CoreBankingPage() {

    useEffect(() => {
        const intervalId = setInterval(() => {
            console.log("Auto-refreshing page...");
            window.location.reload();
        }, 420000); // 1 hour in milliseconds

        return () => clearInterval(intervalId); // Cleanup interval on component unmount
    }, []);
    return (
        <div>
            <Header title="Core Banking Health Status internal" />

            {/* Services Status Table */}
            <Box
                sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.33)",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "20px",
                }}
            >
                <ServicesStatusTable />
            </Box>
        </div>
    );
}

export default CoreBankingPage;