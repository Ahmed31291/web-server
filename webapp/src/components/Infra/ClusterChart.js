import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import styled from "styled-components";

const Container = styled.div`
    padding: 20px;
    background-color: #f9f9f9;
    margin-top: 20px;   
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
    margin-bottom: 20px;
`;

const StatsContainer = styled.div`
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    margin-bottom: 20px;
`;

const StatBox = styled.div`
    background-color: #fff;
    border-radius: 8px;
    padding: 15px;
    margin: 10px;
    min-width: 150px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    text-align: center;
`;

const StatValue = styled.div`
    font-size: 2rem;
    font-weight: bold;
    color: ${props => props.color || '#333'};
`;

const StatLabel = styled.div`
    font-size: 0.9rem;
    color: #666;
    margin-top: 5px;
`;

const ChartsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30px;
    margin-top: 20px;
`;

const ChartContainer = styled.div`
    background-color: white;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
`;

const ChartTitle = styled.h4`
    text-align: center;
    margin-bottom: 15px;
    color: #555;
    font-size: 1.5rem;  /* Increased from existing size */
`;

const ClusterChartsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-gap: 20px;
    
    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

const CenteredChartContainer = styled(ChartContainer)`
    grid-column: 1 / -1;
    width: 70%;
    margin: 0 auto;
`;

const COLORS = {
    "Ready": "#00C49F",
    "NotReady": "#FF8042",
    "Unknown": "#FFBB28",
    "Other": "#0088FE",
    "master": "#8884d8",
    "worker": "#82ca9d",
    "infra": "#ffc658",
};

const parsePercentage = (percentageString) => {
    if (!percentageString) return 0;
    return parseInt(percentageString.replace('%', ''), 10) || 0;
};

const ClusterChart = ({ clusters = [] }) => {
    // Extract all nodes from all clusters
    const allNodes = clusters.flatMap(cluster => cluster.nodes || []);

    // If no nodes data available in clusters, use clusters as nodes
    const nodes = allNodes.length > 0 ? allNodes : clusters;

    // Count unique clusters
    const uniqueClusters = [...new Set(nodes.map(node => node.clusterEndpoint))];
    const totalClusters = uniqueClusters.length;

    // Count nodes by status - ensure each node is counted only once
    const calculateStatusCounts = () => {
        if (!Array.isArray(nodes) || nodes.length === 0) return [];

        const countMap = nodes.reduce((acc, node) => {
            const status = node.status || "Unknown";
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});

        return Object.entries(countMap).map(([name, value]) => ({
            name,
            value,
            color: COLORS[name] || COLORS.Other
        }));
    };

    const nodeStatusData = calculateStatusCounts();

    // Extract node roles from labels
    const nodeRoles = () => {
        const roles = {};

        nodes.forEach(node => {
            // Extract role from name or labels
            let role = "worker";

            if (node.labels) {
                if (node.labels["node-role.kubernetes.io/master"] !== undefined ||
                    node.labels["node-role.kubernetes.io/control-plane"] !== undefined) {
                    role = "master";
                } else if (node.labels["node-role.kubernetes.io/infra"] !== undefined) {
                    role = "infra";
                }
            } else if (node.name) {
                // Try to extract role from name pattern if labels not available
                if (node.name.includes('-master-')) {
                    role = "master";
                } else if (node.name.includes('-infra-')) {
                    role = "infra";
                } else if (node.name.includes('-worker-')) {
                    role = "worker";
                }
            }

            roles[role] = (roles[role] || 0) + 1;
        });

        return roles;
    };

    const roles = nodeRoles();

    // Total nodes
    const totalNodes = nodes.length;

    // Count healthy vs unhealthy nodes
    const healthyNodes = nodes.filter(node => node.status === "Ready").length;
    const unhealthyNodes = totalNodes - healthyNodes;

    // Prepare data for resource usage chart by cluster
    const getClusterResourceData = () => {
        // Group nodes by cluster
        const clusterNodes = {};
        nodes.forEach(node => {
            const clusterName = node.clusterEndpoint || 'unknown';
            if (!clusterNodes[clusterName]) {
                clusterNodes[clusterName] = [];
            }
            clusterNodes[clusterName].push(node);
        });

        // Create data for each cluster
        return Object.entries(clusterNodes).map(([clusterName, clusterNodes]) => ({
            clusterName,
            nodes: clusterNodes.map(node => ({
                name: node.name.split('-').slice(-2).join('-'), // Shortened node name for display
                cpu: parsePercentage(node.usage?.cpuPercentage),
                memory: parsePercentage(node.usage?.memoryPercentage),
                fullName: node.name
            })).sort((a, b) => b.memory - a.memory).slice(0, 6)
                .sort((a, b) => b.name - a.name) // Top 6 nodes by memory usage
        }));
    };

    const clusterResourceData = getClusterResourceData();

    // Calculate average usage
    const avgCpuUsage = nodes.reduce((sum, node) => sum + parsePercentage(node.usage?.cpuPercentage), 0) / (nodes.length || 1);
    const avgMemoryUsage = nodes.reduce((sum, node) => sum + parsePercentage(node.usage?.memoryPercentage), 0) / (nodes.length || 1);

    return (
        <Container>
            <Title>Nodes Status Across {totalClusters} Clusters</Title>

            <StatsContainer>
                <StatBox>
                    <StatValue>{totalNodes}</StatValue>
                    <StatLabel>Total Nodes</StatLabel>
                </StatBox>
                <StatBox>
                    <StatValue color="#00C49F">{healthyNodes}</StatValue>
                    <StatLabel>Healthy Nodes</StatLabel>
                </StatBox>
                <StatBox>
                    <StatValue color={unhealthyNodes > 0 ? "#FF8042" : "#00C49F"}>
                        {unhealthyNodes}
                    </StatValue>
                    <StatLabel>Problematic Nodes</StatLabel>
                </StatBox>
                <StatBox>
                    <StatValue color={avgCpuUsage > 70 ? "#FF8042" : "#00C49F"}>
                        {avgCpuUsage.toFixed(1)}%
                    </StatValue>
                    <StatLabel>Avg CPU Usage</StatLabel>
                </StatBox>
                <StatBox>
                    <StatValue color={avgMemoryUsage > 70 ? "#FF8042" : "#00C49F"}>
                        {avgMemoryUsage.toFixed(1)}%
                    </StatValue>
                    <StatLabel>Avg Memory Usage</StatLabel>
                </StatBox>
                {Object.entries(roles).map(([role, count]) => (
                    <StatBox key={role}>
                        <StatValue color={COLORS[role] || "#0088FE"}>{count}</StatValue>
                        <StatLabel>{role.charAt(0).toUpperCase() + role.slice(1)} Nodes</StatLabel>
                    </StatBox>
                ))}
            </StatsContainer>



            {/* Bar charts for each cluster */}
            <ChartTitle>Resource Usage by Cluster</ChartTitle>
            <ClusterChartsGrid>
                {clusterResourceData.map((clusterData, index) => {
                    // Check if this is the last chart in an odd-length array
                    const isLastInOddArray =
                        index === clusterResourceData.length - 1 &&
                        clusterResourceData.length % 2 === 1;

                    const ContainerComponent = isLastInOddArray ?
                        CenteredChartContainer : ChartContainer;

                    return (
                        <ContainerComponent key={clusterData.clusterName}>
                            <ChartTitle>{clusterData.clusterName.charAt(0).toUpperCase() + (clusterData.clusterName || "Main Cluster").slice(1)} Cluster</ChartTitle>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart
                                    data={clusterData.nodes}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis unit="%" />
                                    <Tooltip
                                        formatter={(value) => `${value}%`}
                                        labelFormatter={(_, payload) => `Node: ${payload[0]?.payload.fullName || ''}`}
                                    />
                                    <Legend />
                                    <Bar
                                        dataKey="cpu"
                                        name="CPU Usage"
                                        fill="#8884d8"
                                    />
                                    <Bar
                                        dataKey="memory"
                                        name="Memory Usage"
                                        fill="#82ca9d"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </ContainerComponent>
                    );
                })}
            </ClusterChartsGrid>
        </Container>
    );
};

export default ClusterChart;