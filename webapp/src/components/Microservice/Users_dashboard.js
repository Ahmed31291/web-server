import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { fetchAllUsers, fetchMAU, fetchActiveSessions, fetchFailedOnboardingCount } from '../../apis/microservice'; // Updated imports
import MAULineChart from './MAULineChart'; // Import the new MAULineChart component

const Container = styled.div`
    padding: 20px;
    background-color: #f9f9f9;
    margin-top: 20px;   
    margin-bottom: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    text-align: center;
`;

const Title = styled.h1`
    color: #333;
    margin-bottom: 20px;
`;

const StatsContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 15px;
    width: 100%;
    max-width: 600px;
    margin: 20px auto;
`;

const Stat = styled.div`
    font-size: 2.3em;
    text-align: center;
    padding: 15px;
    background-color: white;
    border-radius: 25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-left: 15px;
`;

const StatTitle = styled.div`
    font-size: 0.7em; /* Increase font size */
    font-weight: bold;
    margin-bottom: 10px;
    width: 100%;
    white-space: nowrap;
`;

const HighlightedStat = styled(Stat)`
    color: #ff8042; /* Change color */
`;

const MauStat = styled(Stat)`
    color: #8884d8; /* Specific color for MAU */
`;

const ActiveSessionsStat = styled(Stat)`
    color: #82ca9d; /* Specific color for Active Sessions */
`;

const FailedOnboardingStat = styled(Stat)`
    color: #e74c3c; /* Red color for Failed Onboarding */
`;

const DashboardContainer = styled.div`
    display: flex;
    justify-content: space-between;
`;

const UsersDashboard = () => {
    const [allUsers, setAllUsers] = useState(0);
    const [mau, setMau] = useState(0);
    const [activeSessions, setActiveSessions] = useState(0);
    const [failedOnboarding, setFailedOnboarding] = useState(0);

    const currentMonth = new Date().toLocaleString('default', { month: 'long' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const allUsersCount = await fetchAllUsers();
                setAllUsers(allUsersCount);

                const mauCount = await fetchMAU();
                setMau(mauCount);

                const activeSessionsCount = await fetchActiveSessions();
                setActiveSessions(activeSessionsCount);

                const failedOnboardingCount = await fetchFailedOnboardingCount();
                setFailedOnboarding(failedOnboardingCount);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <Container>
            <Title>Users Summary</Title>
            <DashboardContainer>
                <MAULineChart />
                <StatsContainer>
                    <Stat>
                        <StatTitle>All Users</StatTitle>
                        <HighlightedStat>
                            {allUsers}
                        </HighlightedStat>
                    </Stat>
                    <Stat>
                        <StatTitle>{currentMonth}'s Users </StatTitle>
                        <MauStat>
                            {mau}
                        </MauStat>
                    </Stat>
                    <Stat>
                        <StatTitle>Active Today</StatTitle>
                        <ActiveSessionsStat>
                            {activeSessions}
                        </ActiveSessionsStat>
                    </Stat>
                    <Stat>
                        <StatTitle>Failed Onboarding</StatTitle>
                        <FailedOnboardingStat>
                            {failedOnboarding}
                        </FailedOnboardingStat>
                    </Stat>
                </StatsContainer>
            </DashboardContainer>
        </Container>
    );
};

export default UsersDashboard;