import React, { useState, useEffect } from "react";
import Header from "../components/header";
import ClusterStatus from "../components/Infra/ClusterStatus";
import ClusterChart from "../components/Infra/ClusterChart";

// Define the API URL - matches pattern used elsewhere in project
const Infra_URL = process.env.INFRASTRUCTURE_URL || 'http://10.109.34.10:5000/api/infra';

function InfraPage() {
    const [clusters, setClusters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch real cluster/node data from API
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${Infra_URL}/nodes`);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const nodeData = await response.json();

                // Transform node data into cluster format
                const transformedData = transformNodeDataToClusters(nodeData);
                setClusters(transformedData);
                setError(null);
            } catch (error) {
                console.error("Error fetching infrastructure data:", error);
                setError("Failed to load infrastructure data. Please try again later.");
                // Keep sample data for fallback in case of error
                setClusters(getSampleData());
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Function to transform node data from backend to cluster format for components
    const transformNodeDataToClusters = (nodes) => {
        // Group nodes by role (master, worker, infra)
        const roleGroups = {};

        nodes.forEach(node => {
            // Determine node role from name or labels
            let role = "worker";

            if (node.labels) {
                if (node.labels["node-role.kubernetes.io/master"] !== undefined ||
                    node.labels["node-role.kubernetes.io/control-plane"] !== undefined) {
                    role = "master";
                } else if (node.labels["node-role.kubernetes.io/infra"] !== undefined) {
                    role = "infra";
                }
            } else if (node.name) {
                // Try to extract role from name pattern
                if (node.name.includes('-master-')) {
                    role = "master";
                } else if (node.name.includes('-infra-')) {
                    role = "infra";
                } else if (node.name.includes('-worker-')) {
                    role = "worker";
                }
            }

            const clusterName = node.cluster || "OpenShift Cluster";
            const groupKey = `${clusterName}-${role}`;

            if (!roleGroups[groupKey]) {
                roleGroups[groupKey] = {
                    name: `${clusterName} (${role})`,
                    clusterType: role,
                    status: "Healthy",
                    nodes: [],
                    version: node.version || "Unknown",
                    lastCheck: new Date().toLocaleString(),
                    details: ""
                };
            }

            // Add node to role group
            roleGroups[groupKey].nodes.push(node);

            // If any node is not ready, mark cluster as degraded
            if (node.status !== "Ready") {
                roleGroups[groupKey].status = "Degraded";
                roleGroups[groupKey].issue = node.reason || "Node issues";
                roleGroups[groupKey].since = node.lastTransitionTime || new Date().toLocaleString();
                roleGroups[groupKey].details = "One or more nodes are not ready";
            }
        });

        return Object.values(roleGroups);
    };

    // Sample data as fallback
    const getSampleData = () => {
        return [
            {
                name: "Production Cluster",
                status: "Healthy",
                version: "1.24.3",
                lastCheck: "2025-04-10 08:00 AM",
                details: "All services operational"
            },
            {
                name: "Development Cluster",
                status: "Degraded",
                version: "1.23.5",
                lastCheck: "2025-04-10 07:45 AM",
                details: "High memory usage",
                issue: "Memory pressure",
                since: "2025-04-09 11:20 PM"
            },
            {
                name: "Staging Cluster",
                status: "Healthy",
                version: "1.24.0",
                lastCheck: "2025-04-10 07:50 AM",
                details: "All services operational"
            },
            {
                name: "Testing Cluster",
                status: "Degraded",
                version: "1.22.9",
                lastCheck: "2025-04-10 07:30 AM",
                details: "Node issues",
                issue: "Node connectivity problems",
                since: "2025-04-10 05:15 AM"
            }
        ];
    };

    // Trigger a manual health check
    const refreshData = async () => {
        try {
            setLoading(true);
            // Call the POST endpoint to trigger a health check
            await fetch(`${Infra_URL}/nodes/health-check`, {
                method: 'POST'
            });

            // Fetch the updated data
            const response = await fetch(`${Infra_URL}/nodes`);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const nodeData = await response.json();
            const transformedData = transformNodeDataToClusters(nodeData);
            setClusters(transformedData);
            setError(null);
        } catch (error) {
            console.error("Error refreshing data:", error);
            setError("Failed to refresh infrastructure data.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <Header title="Infrastructure Health Status" />

            {/* Optional loading indicator */}
            {loading && <div>Loading infrastructure data...</div>}

            {/* Error message if API call fails */}
            {error && <div style={{ color: 'red', margin: '10px 0' }}>{error}</div>}

            {/* Refresh button */}
            <button
                onClick={refreshData}
                disabled={loading}
                style={{
                    padding: '8px 16px',
                    margin: '10px 0',
                    backgroundColor: '#007bff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: loading ? 'not-allowed' : 'pointer'
                }}
            >
                {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>

            <ClusterChart clusters={clusters} />
            <ClusterStatus clusters={clusters} />
        </div>
    );
}

export default InfraPage;