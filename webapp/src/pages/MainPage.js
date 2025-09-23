import React from "react";
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Header from "../components/header";
// import backgroundImage from "../assets/background/background.png"; // Adjust the path to your image

// Import icons
import microserviceIcon from "../assets/Icons/microservice.png";
import infraIcon from "../assets/Icons/infra.png";
import crmIcon from "../assets/Icons/crm.png";
import saasIcon from "../assets/Icons/saas.png";
import dataManagementIcon from "../assets/Icons/data-management.png";
import bankIcon from "../assets/Icons/bank.png";

function MainPage() {
    const boxes = [
        { label: "Microservice", url: "/microservice", icon: microserviceIcon },
        { label: "Infrastructure", url: "/infra", icon: infraIcon },
        { label: "CRM", url: "/crm", icon: crmIcon },
        { label: "SaaS", url: "/saas", icon: saasIcon },
        { label: "Data Management", url: "/data-management", icon: dataManagementIcon },
        { label: "Core Banking", url: "/core-banking", icon: bankIcon },
    ];

    return (
        <div>
            {/* Header with padding */}
            <Box sx={{ padding: "20px" }}>
                <Header title="Croatia Health and Monitoring" />
            </Box>

            {/* Main Content */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center", // Center horizontally
                    alignItems: "center", // Center vertically
                    flexDirection: "column",
                    width: "100vw", // Full width of the viewport
                    height: "80vh", // Full height of the viewport
                    // backgroundImage: `url(${backgroundImage})`, // Set the background image
                    backgroundSize: "cover", // Ensure the image covers the entire area
                    backgroundPosition: "center", // Center the image
                }}
            >
                {/* Flexbox Layout */}
                <Box
                    sx={{
                        margin: "0px",
                        display: "flex",
                        justifyContent: "center", // Center content horizontally
                        alignItems: "center", // Center content vertically
                        flexWrap: "wrap",
                        gap: "50px", // Adjusted gap for better spacing
                        width: "90%",
                        height: "auto", // Adjust height dynamically based on content
                        padding: "10px", // Add padding to prevent content from touching edges
                        boxSizing: "border-box", // Ensure padding is included in the box model
                    }}
                >
                    {boxes.map((box, index) => (
                        <Box
                            key={index}
                            sx={{
                                width: { xs: "30%", sm: "30%", md: "30%" }, // Adjusted width for 3 boxes per row
                                height: "350px", // Increased height to fit icon and text
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "20px",
                                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                                backgroundColor: index % 2 === 0 ? "rgba(23, 84, 215, 0.33)" : "rgba(215, 84, 23, 0.33)", // Alternate colors
                                transition: "transform 0.2s",
                                "&:hover": {
                                    transform: "scale(1.1)", // Slightly larger hover effect
                                    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
                                },
                                margin: "auto", // Center the boxes
                            }}
                        >
                            <Link to={box.url} style={{ textDecoration: "none", width: "100%", height: "100%" }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        height: "100%",
                                    }}
                                >
                                    {/* Icon */}
                                    <Box
                                        component="img"
                                        src={box.icon}
                                        alt={box.label}
                                        sx={{ width: "150px", height: "150px", marginTop: "20px", marginBottom: "10px" }}
                                    />

                                    {/* Label */}
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: "#333",
                                            fontWeight: "bold", // Ensure consistent bold font weight
                                            marginTop: "20px",
                                            fontSize: "1.75rem", // Slightly increased font size for better readability
                                            textAlign: "center", // Center text
                                            fontFamily: "'Roboto', sans-serif", // Use a modern sans-serif font
                                        }}
                                    >
                                        {box.label}
                                    </Typography>
                                </Box>
                            </Link>
                        </Box>
                    ))}
                </Box>
            </Box>
        </div>
    );
}

export default MainPage;