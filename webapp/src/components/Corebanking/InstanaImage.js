import React, { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { Card, CardContent, Typography, Box } from '@mui/material';
import styled from 'styled-components';

const Container = styled.div`
    padding: 20px;    
    background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(176, 189, 203, 0.41) 100%);
    border-radius: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 50px;
    border: 3px solid rgba(25, 118, 210, 0.2);
`;
const StyledCard = styled(Card)`
    min-height: 400px;
    padding: 20px;
    background: linear-gradient(135deg, rgba(248, 250, 251, 0.41) 0%, rgba(136, 146, 156, 0.41) 100%);
    border-radius: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border: 3px solid rgba(25, 118, 210, 0.2);
    display: flex;
    justify-content: center;
    align-items: center;
`;

const StyledTypography = styled(Typography)`
    text-align: center;
    color: #000000ff;
    font-weight: bold;
`;

const StyledImage = styled.img`
    width: 100%;
    border-radius: 20px;
`;

const InstanaImage = () => {
    const [imageSrc, setImageSrc] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('http://10.109.34.10:7001/')
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.blob();
            })
            .then((blob) => {
                const url = URL.createObjectURL(blob);
                setImageSrc(url);
            })
            .catch((err) => {
                console.error('Error fetching Instana image:', err);
                setError(err.message);
            });
    }, []);

    if (error) {
        return (
            <StyledCard>
                <StyledTypography color="error">{error}</StyledTypography>
            </StyledCard>
        );
    }

    if (!imageSrc) {
        return (
            <StyledCard>
                <CircularProgress />
            </StyledCard>
        );
    }

    return (
        <Container>
            <CardContent>
                <StyledTypography variant="h5">Performance Statistics </StyledTypography>
                <Box sx={{ mt: 3 }}>
                    <StyledImage src={imageSrc} alt="Instana" />
                </Box>
            </CardContent>
        </Container>
    );
};

export default InstanaImage;