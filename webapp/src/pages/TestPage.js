import React from "react";
import Header from "../components/header";
import Box from '@mui/material/Box';
import TransferDashboard from "../components/Microservice/TransferDashboard";

function TestPage() {
  return (
    <div style={{ padding: "20px" }}>
      <Header title="Test" />

      {/* Box container with styling similar to other pages */}
      <Box
        sx={{
          backgroundColor: "rgba(23, 84, 215, 0.33)",
          borderRadius: "10px",
          padding: "20px",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        <TransferDashboard />
      </Box>
    </div>
  );
}

export default TestPage;