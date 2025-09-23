import React from 'react';
import styled from 'styled-components';
import { useOverview } from '../../hooks/useOverview';

const Container = styled.div`
    padding: 20px;    
    background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(176, 189, 203, 0.41) 100%);
    border-radius: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-top: 50px;
    border: 3px solid rgba(25, 118, 210, 0.2);
`;

const Title = styled.h2`
    text-align: center;
    color: #000000ff;
    margin-bottom: 10px;
`;

const Row = styled.div`
    display: flex;
    gap: 20px;
    justify-content: space-between;
    align-items: stretch;
    flex-wrap: wrap;
    margin-top: 10px;
`;

const Card = styled.div`
    flex: 1 1 220px;
    min-width: 180px;
    padding: 18px 20px;
    border-radius: 16px;
    background: #ffffff;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
    transition: all 200ms ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(25, 118, 210, 0.12);

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        border-color: rgba(25, 118, 210, 0.3);
    }
`;

const Icon = styled.div`
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: white;
`;

const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Label = styled.div`
    font-size: 0.9rem;
    color: #666;
    font-weight: 600;
`;

const Value = styled.div`
    font-size: 1.8rem;
    font-weight: 700;
    margin-top: 4px;
    color: #222;
`;

const Sub = styled.div`
    font-size: 0.85rem;
    color: #888;
`;

const GradientBank = styled(Icon)`
    background: #95b8e5;
`;
const GradientLock = styled(Icon)`
    background: #ff8042;
`;
const GradientCheck = styled(Icon)`
    background: #82ca9d;
`;
const GradientTime = styled(Icon)`
    background: #8884d8;
`;

const GradientDelta = styled(Icon)`
    background: ${props => props.value > 0 ? '#ff4d4f' : '#52c41a'};
`;

const DeltaValue = styled.span`
    color: ${props => props.value > 0 ? '#ff4d4f' : '#52c41a'};
    font-size: 1.8rem;
    margin-left: 8px;
`;

const SlotBadge = styled.span`
    background: #e6f4ff;
    color: #1890ff;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 0.75rem;
    margin-left: 8px;
`;

const OverviewDashboard = () => {
    const { overview, loading, error } = useOverview();

    if (loading) return <Container>Loading overview...</Container>;
    if (error) return <Container>Error loading overview: {error}</Container>;

    const row = overview && overview.length ? overview[0] : {};

    const fmt = n => (typeof n === 'number' ? n.toLocaleString() : n);

    return (
        <Container>
            <Title>Users & Transactions Overview</Title>
            {/* <Sub style={{ textAlign: 'center', marginBottom: '20px' }}>{row.RUN_TIME || row.run_time || '-'}</Sub> */}

            <Row>
                <Card>
                    <HeaderRow>
                        <div>
                            <Label>Customers</Label>
                            <Sub>Total registered customers</Sub>
                        </div>
                        <GradientBank>🏦</GradientBank>
                    </HeaderRow>
                    <Value>{fmt(row.CUSTOMERS || row.customers || 0)}</Value>
                </Card>

                <Card>
                    <HeaderRow>
                        <div>
                            <Label>Locked Transactions</Label>
                            <Sub>Active locked amount events</Sub>
                        </div>
                        <GradientLock>🔒</GradientLock>
                    </HeaderRow>
                    <Value>
                        {fmt(row.LOCKED_TRX_TOTAL || row.locked_total || 0)}
                    </Value>
                </Card>

                <Card>
                    <HeaderRow>
                        <div>
                            <Label>New Locked Events</Label>
                            <Sub>Change in current slot</Sub>
                        </div>
                        <GradientDelta value={row.LOCKED_DELTA || 0}>
                            {(row.LOCKED_DELTA || 0) > 0 ? '📈' : '📉'}
                        </GradientDelta>
                    </HeaderRow>
                    <Value>
                        {row.LOCKED_DELTA === 0 ? (
                            'No Change'
                        ) : (
                            <DeltaValue value={row.LOCKED_DELTA}>
                                {row.LOCKED_DELTA > 0 ? '+' : ''}{fmt(row.LOCKED_DELTA)}
                            </DeltaValue>
                        )}
                    </Value>
                </Card>

            </Row>
        </Container>
    );
};

export default OverviewDashboard;
