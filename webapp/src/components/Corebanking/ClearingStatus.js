import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { CircularProgress } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PaymentsIcon from '@mui/icons-material/Payments';
import { getClearingStatus } from '../../apis/corebanking';

const Container = styled.div`
        display: flex;
        flex-direction: column;
        gap: 40px;
        background: linear-gradient(
                135deg,
                rgba(255, 255, 255, 1) 0%,
                rgba(136, 146, 156, 0.41) 100%
        );
        border-radius: 24px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
        border: 3px solid rgba(25, 118, 210, 0.2);
        padding: 40px;
        margin: 0;
        width: 100%;
        height: 100%;
        transition: all 0.3s ease;

        &:hover {
                box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
                transform: translateY(-2px);
        }
`;

const Header = styled.h3`
        margin: 0;
        font-size: 18px;
        color: #0f172a;
        position: relative;
        padding-bottom: 8px;

        &:after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 0;
                width: 48px;
                height: 4px;
                background: linear-gradient(90deg, #049fffff 0%, rgba(255,146,4,0.44) 100%);
                border-radius: 4px;
        }
`;

const Row = styled.div`
        display: flex;
        gap: 16px;
        align-items: stretch;
        width: 100%;
`;

const Left = styled.div`
        flex: 1;
        animation: fadeIn 0.5s ease;

        @keyframes fadeIn {
                from { opacity: 0; transform: translateY(6px); }
                to { opacity: 1; transform: translateY(0); }
        }
`;

const Counts = styled.div`
        color: #334155;
        display: flex;
        gap: 12px;
        font-weight: 700;
        background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(250,250,250,0.85));
        padding: 12px 16px;
        border-radius: 12px;
        width: 100%;
        box-sizing: border-box;
`;

const Badge = styled.div`
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: ${props => (props.status && props.status.includes('Successfully') ? 'linear-gradient(90deg,#10b981,#16a34a)' : props.status === 'Clearing File Is Empty' ? 'linear-gradient(90deg,#f59e0b,#f97316)' : 'linear-gradient(90deg,#ef4444,#dc2626)')};
        color: white;
        padding: 8px 12px;
        border-radius: 999px;
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.2px;
        box-shadow: 0 6px 18px rgba(12,20,30,0.08);
`;

const KPIGrid = styled.div`
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        width: 100%;
`;

const KPICard = styled.div`
        display: flex;
        gap: 12px;
        align-items: center;
        background: white;
        padding: 12px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(12,20,30,0.06);
`;

const KPIIconWrap = styled.div`
        width: 44px;
        height: 44px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, rgba(6,182,212,0.12), rgba(251,146,60,0.08));
`;

const KPIValue = styled.div`
        font-size: 18px;
        color: #0f172a;
        font-weight: 800;
`;

const KPIHeader = styled.div`
        font-size: 12px;
        color: #64748b;
`;

const FileDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const FileLabel = styled.div`
    color: #64748b;
    font-size: 0.85em;
    font-weight: 500;
`;

export default function ClearingStatus() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;
        const fetchData = async () => {
            try {
                const res = await getClearingStatus();
                if (!mounted) return;
                setData(res && res.length ? res[0] : null);
            } catch (err) {
                if (!mounted) return;
                setError(err.message || 'Error fetching clearing status');
            } finally {
                mounted && setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 60000);
        return () => { mounted = false; clearInterval(interval); };
    }, []);

    if (loading) return (
        <Container>
            <Header>Clearing File Check</Header>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
            </div>
        </Container>
    );

    if (error) return (
        <Container>
            <Header>Clearing File Check</Header>
            <div>Error: {error}</div>
        </Container>
    );

    if (!data) return (
        <Container>
            <Header>Clearing File Check</Header>
            <div>No clearing data available</div>
        </Container>
    );
    const status = data.STATUS || '';
    const isSuccess = status.includes('Successfully');

    return (
        <Container>
            <Header>Clearing File Check</Header>

            <Row>
                <KPIGrid>
                    <KPICard>
                        <KPIIconWrap>
                            <ReceiptLongIcon style={{ color: '#0369a1', fontSize: 22 }} />
                        </KPIIconWrap>
                        <div>
                            <KPIHeader>Visa Files</KPIHeader>
                            <KPIValue>{data.VISA_FILE_COUNT}</KPIValue>
                        </div>
                    </KPICard>

                    <KPICard>
                        <KPIIconWrap>
                            <AccountBalanceWalletIcon style={{ color: '#0ea5a8', fontSize: 22 }} />
                        </KPIIconWrap>
                        <div>
                            <KPIHeader>Success Txns</KPIHeader>
                            <KPIValue>{data.VISA_COUNT}</KPIValue>
                        </div>
                    </KPICard>

                    <KPICard>
                        <KPIIconWrap>
                            <PaymentsIcon style={{ color: '#fb923c', fontSize: 22 }} />
                        </KPIIconWrap>
                        <div>
                            <KPIHeader>Payment Orders</KPIHeader>
                            <KPIValue>{data.PO_COUNT}</KPIValue>
                        </div>
                    </KPICard>
                </KPIGrid>

            </Row>

            <Row>
                <Left>
                    <FileDetails>
                        <FileLabel>Summary</FileLabel>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>{status || 'Unknown'}</div>
                    </FileDetails>

                </Left>
            </Row>
        </Container>
    );
}
