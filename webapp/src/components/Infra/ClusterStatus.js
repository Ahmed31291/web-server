import React from "react";
import styled from "styled-components";
import { format, parseISO } from "date-fns";

const COLORS = {
    "Ready": "#00C49F",
    "NotReady": "#FF8042",
    "Unknown": "#FFBB28",
    "Other": "#0088FE",
    "master": "#8884d8",
    "worker": "#82ca9d",
    "infra": "#ffc658",
    "dmz-ingress": "#8884d8",
    "corebanking": "#82ca9d",
    "main": "#0088FE",
    "isva": "#FFBB28",
    "shared": "#FF8042"
};

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin: 20px 0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    border-radius: 8px;
    overflow: hidden;
`;

const THead = styled.thead`
    background-color: #f5f5f5;
`;

const Th = styled.th`
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #ddd;
`;

const Td = styled.td`
    padding: 12px 15px;
    border-bottom: 1px solid #ddd;
`;

const Tr = styled.tr`
    &:hover {
        background-color: #f9f9f9;
    }
    
    ${props => props.status === "NotReady" && `
        background-color: #ffebee;
        &:hover {
            background-color: #ffcdd2;
        }
    `}
`;

const StatusBadge = styled.span`
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.85rem;
    font-weight: 500;
    
    ${props => {
        if (props.status === "Ready") {
            return `
                background-color: #e6f4ea;
                color: #137333;
            `;
        } else {
            return `
                background-color: #ffebee;
                color: #c62828;
            `;
        }
    }}
`;

const UsageBar = styled.div`
    width: 100%;
    background-color: #e0e0e0;
    border-radius: 10px;
    height: 8px;
    margin-top: 4px;
    overflow: hidden;
`;

const UsageFill = styled.div`
    height: 100%;
    border-radius: 10px;
    width: ${props => Math.min(Math.max(props.percentage || 0, 0), 100)}%;
    background-color: ${props => {
        const percentage = props.percentage || 0;
        if (percentage < 50) return '#4caf50'; // Green
        if (percentage < 75) return '#ff9800'; // Orange
        return '#f44336'; // Red
    }};
`;

const UsageContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const UsageText = styled.div`
    font-size: 0.85rem;
    color: #555;
`;

const SectionTitle = styled.h3`
    text-align: center;
    color: #333;
    margin-bottom: 10px;
    font-size: 1.8rem;
    color: #333;
`;

const Container = styled.div`
    padding: 20px;
    background-color: #f9f9f9;
    margin-top: 5px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const ClusterMemberships = styled.div`
    margin-top: 4px;
    font-size: 0.8rem;
    color: #666;
    line-height: 1.5;
`;

const Badge = styled.span`
    display: inline-block;
    padding: 2px 6px;
    margin-right: 4px;
    margin-bottom: 4px;
    border-radius: 10px;
    background-color: #e0f2f1;
    color: #00796b;
    font-size: 0.75rem;
    font-weight: 500;
`;

const FilterContainer = styled.div`
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 10px;
`;

const Select = styled.select`
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #ddd;
    background-color: white;
    font-size: 0.9rem;
    min-width: 180px;
`;

const ClusterBadge = styled.span`
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.85rem;
    font-weight: 500;
    background-color: ${props => props.bgColor || '#e0f2f1'};
    color: ${props => props.textColor || 'white'};
`;

const formatDate = (dateString) => {
    try {
        if (!dateString) return "N/A";
        return format(parseISO(dateString), "MMM dd, yyyy HH:mm");
    } catch (error) {
        console.error("Date formatting error:", error);
        return dateString || "N/A";
    }
};

const parsePercentage = (percentageString) => {
    if (!percentageString) return 0;
    return parseInt(percentageString.replace('%', ''), 10) || 0;
};

const ClusterStatus = ({ clusters = [] }) => {
    // Extract nodes from clusters if available
    const nodes = clusters.flatMap(cluster =>
        cluster.nodes || []
    );

    // If no nodes data is provided in clusters, use clusters array directly
    const nodeData = nodes.length > 0 ? nodes : clusters;

    // Get unique clusters
    const uniqueClusters = [...new Set(nodeData.flatMap(node =>
         [node.clusterEndpoint]
    ))];

    // Sort the nodeData by clusterEndpoint and then by hostname/name
    const sortedNodeData = [...nodeData].sort((a, b) => {
        // First sort by primary cluster
        const clusterA = (a.clusterEndpoint || "Main Cluster").toLowerCase();
        const clusterB = (b.clusterEndpoint || "Main Cluster").toLowerCase();
        const clusterCompare = clusterA.localeCompare(clusterB);

        if (clusterCompare !== 0) return clusterCompare;

        // Then sort by hostname/name
        const nameA = (a.uniqueId || a.name || "").toLowerCase();
        const nameB = (b.uniqueId || b.name || "").toLowerCase();
        return nameA.localeCompare(nameB);
    });

    // Function to display cluster memberships with improved styling
    const renderClusterMemberships = (node) => {
        const clusterName = node.clusterEndpoint || "Main Cluster";
        const displayName = clusterName.charAt(0).toUpperCase() + clusterName.slice(1);

        // Determine color for the cluster badge
        const bgColor = COLORS[clusterName.toLowerCase()] || COLORS.Other;

        // Calculate contrasting text color (simple white or black based on background)
        const getContrastColor = (hexColor) => {
            // Convert hex to RGB
            const r = parseInt(hexColor.slice(1, 3), 16);
            const g = parseInt(hexColor.slice(3, 5), 16);
            const b = parseInt(hexColor.slice(5, 7), 16);

            // Calculate brightness (simple formula)
            const brightness = (r * 299 + g * 587 + b * 114) / 1000;

            // Return black for light colors, white for dark
            return brightness > 125 ? '#000000' : '#ffffff';
        };

        const textColor = getContrastColor(bgColor);

        return (
            <ClusterBadge bgColor={bgColor} textColor={textColor}>
                {displayName}
            </ClusterBadge>
        );
    };

    // Add cluster filter
    const [selectedCluster, setSelectedCluster] = React.useState("all");

    // Filter nodes based on selected cluster
    const filteredNodeData = selectedCluster === "all"
        ? sortedNodeData
        : sortedNodeData.filter(node =>
            node.clusterEndpoint === selectedCluster 
        );

    // Filter problematic nodes based on selected cluster
    const problematicNodes = filteredNodeData.filter(node => node.status !== "Ready");

    return (
        <Container>
            <SectionTitle>Node Status Detailed</SectionTitle>

            {/* Add cluster filter dropdown */}
            <FilterContainer>
                <label htmlFor="cluster-filter">Filter by cluster: </label>
                <Select
                    id="cluster-filter"
                    value={selectedCluster}
                    onChange={(e) => setSelectedCluster(e.target.value)}
                >
                    <option value="all">All Clusters</option>
                    {uniqueClusters.map(cluster => (
                        <option key={cluster} value={cluster}>
                            {cluster}
                        </option>
                    ))}
                </Select>
            </FilterContainer>

            <StyledTable>
                <THead>
                    <tr>
                        <Th>Node Name</Th>
                        <Th>Status</Th>
                        <Th>Cluster</Th>
                        <Th>CPU Usage</Th>
                        <Th>Memory Usage</Th>
                        <Th>Last Transition</Th>
                    </tr>
                </THead>
                <tbody>
                    {filteredNodeData.map((node, index) => (
                        <Tr key={index} status={node.status}>
                            <Td>{node.name || "Unknown"}</Td>
                            <Td>
                                <StatusBadge status={node.status}>
                                    {node.status || "Unknown"}
                                </StatusBadge>
                            </Td>
                            <Td>{renderClusterMemberships(node)}</Td>
                            <Td>
                                <UsageContainer>
                                    <UsageText>
                                        {node.usage?.cpu || "N/A"} ({node.usage?.cpuPercentage || "N/A"})
                                    </UsageText>
                                </UsageContainer>
                                <UsageBar>
                                    <UsageFill percentage={parsePercentage(node.usage?.cpuPercentage)} />
                                </UsageBar>
                            </Td>
                            <Td>
                                <UsageContainer>
                                    <UsageText>
                                        {node.usage?.memory || "N/A"} ({node.usage?.memoryPercentage || "N/A"})
                                    </UsageText>
                                </UsageContainer>
                                <UsageBar>
                                    <UsageFill percentage={parsePercentage(node.usage?.memoryPercentage)} />
                                </UsageBar>
                            </Td>
                            <Td>{formatDate(node.lastTransitionTime)}</Td>
                        </Tr>
                    ))}
                </tbody>
            </StyledTable>

            {problematicNodes.length > 0 && (
                <>
                    <SectionTitle>Problematic Nodes</SectionTitle>
                    <StyledTable>
                        <THead>
                            <tr>
                                <Th>Node Name</Th>
                                <Th>Status</Th>
                                <Th>Reason</Th>
                                <Th>Cluster</Th>
                                <Th>CPU Usage</Th>
                                <Th>Memory Usage</Th>
                                <Th>Since</Th>
                            </tr>
                        </THead>
                        <tbody>
                            {problematicNodes.map((node, index) => (
                                <Tr key={index} status={node.status}>
                                    <Td>{node.name || "Unknown"}</Td>
                                    <Td>
                                        <StatusBadge status={node.status}>
                                            {node.status || "Unknown"}
                                        </StatusBadge>
                                    </Td>
                                    <Td>{node.reason || "N/A"}</Td>
                                    <Td>{renderClusterMemberships(node)}</Td>
                                    <Td>
                                        <UsageContainer>
                                            <UsageText>
                                                {node.usage?.cpu || "N/A"} ({node.usage?.cpuPercentage || "N/A"})
                                            </UsageText>
                                        </UsageContainer>
                                        <UsageBar>
                                            <UsageFill percentage={parsePercentage(node.usage?.cpuPercentage)} />
                                        </UsageBar>
                                    </Td>
                                    <Td>
                                        <UsageContainer>
                                            <UsageText>
                                                {node.usage?.memory || "N/A"} ({node.usage?.memoryPercentage || "N/A"})
                                            </UsageText>
                                        </UsageContainer>
                                        <UsageBar>
                                            <UsageFill percentage={parsePercentage(node.usage?.memoryPercentage)} />
                                        </UsageBar>
                                    </Td>
                                    <Td>{formatDate(node.lastTransitionTime)}</Td>
                                </Tr>
                            ))}
                        </tbody>
                    </StyledTable>
                </>
            )}
        </Container>
    );
};

export default ClusterStatus;