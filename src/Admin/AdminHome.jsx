// src/Admin/AdminHome.jsx
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function AdminHome() {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [chartOptions, setChartOptions] = useState({});

  useEffect(() => {
    setChartData({
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "Monthly Sales",
          data: [12, 19, 3, 5, 2, 3],
          borderColor: "rgba(75,192,192,1)",
          backgroundColor: "rgba(75,192,192,0.2)",
          tension: 0.4,
        },
      ],
    });
  
    setChartOptions({
        responsive: true,
        plugins: {
          legend: { position: "top" },
          title: { display: true, text: "Sales Overview" },
        },
        scales: {
          x: {
            grid: {
              drawOnChartArea: false, // disables vertical grid lines
              drawTicks: false,        // optional: disables tick lines
            },
          },
          y: {
            grid: {
              drawOnChartArea: false, // disables horizontal grid lines
              drawTicks: false,        // optional
            },
          },
        },
      });
      
  }, []);
  

  return (
    <div className="p-3">
      <h3 className="mb-3">Sales Overview</h3>
      <div className="chart-container" style={{ width: "100%", maxWidth: "800px", margin: "0 auto" }}>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default AdminHome;
