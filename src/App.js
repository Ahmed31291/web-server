import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MicroservicePage from "./pages/MicroservicePage";
import MainPage from "./pages/MainPage";
import SaasPage from "./pages/Saas";
import CrmPage from "./pages/crmPage";
import DataManagementPage from "./pages/dataManagmentPage";
import InfraPage from "./pages/infraPage";
import CoreBankingPage from "./pages/CoreBankingPage";
import CoreBankingPageHourly from "./pages/CorebankinginternalhourlyPage";
import TestPage from "./pages/TestPage"; // Import the new test page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/microservice" element={<MicroservicePage />} />
        <Route path="/saas" element={<SaasPage />} />
        <Route path="/crm" element={<CrmPage />} />
        <Route path="/data-management" element={<DataManagementPage />} />
        <Route path="/infra" element={<InfraPage />} />
        <Route path="/core-banking" element={<CoreBankingPage />} />
        <Route path="/core-banking-hourly" element={<CoreBankingPageHourly />} />
        {/* Add other routes as needed */}

        <Route path="/test" element={<TestPage />} /> {/* Add the new route */}
      </Routes>
    </Router>
  );
}

export default App;
