import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// Create a theme with a custom elegant font
const theme = createTheme({
    typography: {
        fontFamily: "'Playfair Display', serif", // Elegant font
    },
});

export default function Header({ title }) {
    const currentDate = new Intl.DateTimeFormat('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Asia/Riyadh'
    }).format(new Date());

    const currentTime = new Intl.DateTimeFormat('en-GB', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
        timeZone: 'Asia/Riyadh'
    }).format(new Date()).toUpperCase();

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppBar
                position="static"
                sx={{
                    backgroundColor: "rgb(255, 255, 255)",
                    boxShadow: "none",
                    borderRadius: "50px",
                    padding: "10px 20px",
                }}
            >
                <Container>
                    <Toolbar sx={{ display: "flex", justifyContent: "space-between", py: 2 }}>
                        {/* Left Logo */}
                        <Box component="img" src="assets/logos/croatia.png" alt="Left Logo" sx={{ height: 50 }} />

                        {/* Title */}
                        <Box sx={{ textAlign: "center" }}>
                            <Typography variant="h4" component="div" sx={{ color: "black", fontWeight: "bold" }}>
                                {title}
                            </Typography>
                            <Typography
                                variant="body1"
                                component="div"
                                sx={{ color: "black", fontSize: "1.2rem", fontWeight: "500" }} // Increased size and weight
                            >
                                {currentDate} {currentTime}
                            </Typography>
                        </Box>

                        {/* Right Logo */}
                        <Box component="img" src="assets/logos/alrajhi.png" alt="Right Logo" sx={{ height: 50 }} />
                    </Toolbar>
                </Container>
            </AppBar>
        </ThemeProvider>
    );
}
