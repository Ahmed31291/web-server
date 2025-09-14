import React, { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import styled from 'styled-components';

const Container = styled.div`
    padding: 20px;
    background-color:rgb(253, 253, 253);
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    size: 80%;
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
    font-size: 32px;
    font-weight: bold;
    
`;

const LoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    size: 80%;

`;

const InstanaImage = () => {
    const [imageSrc, setImageSrc] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('http://10.109.34.10:7000/')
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
        return <Container>Error loading image: {error}</Container>;
    }

    if (!imageSrc) {
        return (
            <LoaderContainer>
                <CircularProgress />
            </LoaderContainer>
        );
    }

    return (
        <Container>
            <Title>Third Party Performance</Title>
            <img src={imageSrc} alt="Instana" style={{ width: '100%', borderRadius:'20px' }} />
        </Container>
    );
};

export default InstanaImage;