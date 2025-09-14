import React, { useEffect, useState } from "react";
import Header from "../components/header";
import PieChartComponent from "../components/Microservice/piechart";
import PodTable from "../components/Microservice/PodTable";
import QueryResultsTable from "../components/Microservice/QueryResultsTable";
import InstanaImage from "../components/Microservice/InstanaImage";
import ResponseCodePieChart from "../components/Microservice/ResponseCodePieChart";
import NIPie from "../components/Microservice/NIPie";
import { CircularProgress } from "@mui/material";
import OnboardingStatus from '../components/Microservice/OnboardingStatusPieChart';
import OnboardingHistogram from '../components/Microservice/OnboardingHistogram';
import NITable from '../components/Microservice/NITable';
import UsersDashboard from '../components/Microservice/Users_dashboard';
import { usePodsData, useQueryResultsData } from '../hooks';
import Box from '@mui/material/Box';

function MicroservicePage() {
  const { pods, statusData } = usePodsData();
  const { queryResults, responseCodeData, isQueryLoading } = useQueryResultsData();
  const [currentPage, setCurrentPage] = useState(1);
  const [queryCurrentPage, setQueryCurrentPage] = useState(1);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Auto-refreshing page...");
      window.location.reload();
    }, 420000); // 1 hour in milliseconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <Header title="Microservices Health Status" />

      {/* Charts Container */}
      <div style={{ display: "flex", justifyContent: "space-around", marginBottom: "20px" }}>
        {/* Pie Chart for Status Distribution */}
  
            <div style={{ flex: 1, marginRight: "10px" }}>
          <PieChartComponent data={statusData} />
        </div> 
        {/* Pie Chart for Response Code Summary */}
        <div style={{ flex: 1, marginLeft: "10px" }}>
          <ResponseCodePieChart data={responseCodeData} />
        </div>
      </div>

   {/* Pod Table */}
       {pods && pods.length > 0 && pods.some(pod => pod.status !== "Running") && (
        <Box
          sx={{
            backgroundColor: "rgba(23, 84, 215, 0.33)", // First color
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <PodTable pods={pods} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </Box>
      )}

      {/* Query Results Table */}
      <Box
        sx={{
          backgroundColor: "rgba(215, 84, 23, 0.33)", // Second color
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "450px",
        }}
      >
        {isQueryLoading ? (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "20px" }}>
            <CircularProgress />
          </div>
        ) : (
          <QueryResultsTable
            queryResults={queryResults}
            queryCurrentPage={queryCurrentPage}
            setQueryCurrentPage={setQueryCurrentPage}
          />
        )}
      </Box>

      {/* Users Dashboard */}
      <Box
        sx={{
          backgroundColor: "rgba(23, 84, 215, 0.33)", // Alternate back to first color
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "20px",
          marginTop: "1200px",
        }}
      >
        <UsersDashboard />
      </Box>

      {/* Onboarding Histogram and Onboarding Status Container */}
      <Box
        sx={{
          backgroundColor: "rgba(215, 84, 23, 0.33)", // Alternate back to second color
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <div style={{ flex: 1, marginRight: "10px" }}>
            <OnboardingStatus />
          </div>
          <div style={{ flex: 1, marginLeft: "10px" }}>
            <OnboardingHistogram />
          </div>
        </div>
      </Box>

      {/* NI Query Results */}
      <Box
        sx={{
          backgroundColor: "rgba(23, 84, 215, 0.33)", // Alternate back to first color
          borderRadius: "10px",
          padding: "20px",
          marginBottom: "320px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <div style={{ flex: 1, marginRight: "10px" }}>
            <NIPie />
          </div>
          <div style={{ flex: 1, marginLeft: "10px" }}>
            <NITable />
          </div>
        </div>
      </Box>

      {/* Instana Image */}
      <Box
        sx={{
          backgroundColor: "rgba(215, 84, 23, 0.33)", // Alternate back to second color
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <InstanaImage />
      </Box>
    </div>
  );
}

export default MicroservicePage;