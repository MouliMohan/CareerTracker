
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
} from "chart.js";

import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement
);

function StatusChart({ applications }) {
    const statuses = [
        "Wishlist",
        "Applied",
        "Interview",
        "Offer",
        "Closed"
    ];

    const statusCounts = statuses.map((status) =>
        applications.filter((app) => app.status === status).length
    );

    const doughnutData = {
        labels: statuses,
        datasets: [
            {
                label: "Applications",
                data: statusCounts,
                backgroundColor: [
                    "#8b5cf6",
                    "#3b82f6",
                    "#f59e0b",
                    "#10b981",
                    "#ef4444"
                ],
                borderWidth: 2,
                borderColor: "#ffffff"
            }
        ]
    };

    const barData = {
        labels: statuses,
        datasets: [
            {
                label: "Number of Applications",
                data: statusCounts,
                backgroundColor: [
                    "#8b5cf6",
                    "#3b82f6",
                    "#f59e0b",
                    "#10b981",
                    "#ef4444"
                ],
                borderRadius: 7
            }
        ]
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0
                }
            }
        }
    };

    return (
        <div className="charts-grid">
            <div className="status-chart">
                <h2>Application Status Distribution</h2>
                <div className="chart-container">
                    <Doughnut data={doughnutData} options={doughnutOptions} />
                </div>
            </div>

            <div className="status-chart">
                <h2>Applications by Status</h2>
                <div className="chart-container">
                    <Bar data={barData} options={barOptions} />
                </div>
            </div>
        </div>
    );
}

export default StatusChart;
