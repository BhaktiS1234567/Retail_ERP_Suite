import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ 

export default function ViewTodaySale() {
  const { currentUser, logout } = useAuth(); // ✅ get user & logout from context
  const navigate = useNavigate();
  const [todaySales, setTodaySales] = useState([]);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Load sales from localStorage on page load
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("todaySales")) || [];
    setTodaySales(stored);
    renderChart(stored);
  }, []);

  const renderChart = (sales) => {
    if (!chartRef.current) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (sales.length === 0) return;

    const ctx = chartRef.current.getContext("2d");

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: sales.map((s) =>
          new Date(s.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ),
        datasets: [
          {
            label: "Sales Amount",
            data: sales.map((s) => s.amount),
            borderColor: "#fbbf24",
            backgroundColor: "rgba(251,191,36,0.2)",
            fill: true,
            borderWidth: 2,
            tension: 0.4,
          },
        ],
      },
      options: {
        plugins: { legend: { labels: { color: "#fff" } } },
        scales: {
          x: { ticks: { color: "#9ca3af" } },
          y: { ticks: { color: "#9ca3af" } },
        },
      },
    });
  };


    // ========== Dynamic User Info ==========
  const username =
    currentUser?.name ||
    currentUser?.email?.split("@")[0] ||
    localStorage.getItem("username") ||
    "User";

  // Utility: find most frequent hour
  const findPeakHour = (arr) => {
    if (!arr.length) return "--";
    const freq = {};
    arr.forEach((n) => (freq[n] = (freq[n] || 0) + 1));
    return Object.keys(freq).reduce((a, b) => (freq[a] > freq[b] ? a : b));
  };

  const handleLogout = () => {
  logout();
  setTimeout(() => navigate("/billing-pos"), 200);
};

  // Summary
  const totalSales = todaySales.reduce((sum, s) => sum + s.amount, 0);
  const avgBill = todaySales.length ? totalSales / todaySales.length : 0;
  const peakHour = findPeakHour(todaySales.map((s) => new Date(s.time).getHours()));

  return (
    <div className="bg-[#0f172a] text-gray-100 min-h-screen">
{/* HEADER */}
<header className="flex justify-between items-center px-8 py-4 bg-gray-800/60 backdrop-blur-md shadow-md sticky top-0 z-50">
  <h1 className="text-2xl font-semibold text-amber-400">📊 Today’s Sales Dashboard</h1>

  <div className="relative group bg-gray-700/40 px-4 py-2 rounded-full flex items-center space-x-4 cursor-pointer">
    <div className="text-right">
      <p className="text-sm text-gray-300 font-medium">
        Welcome
      </p>
      <p className="font-semibold text-white">{username}</p>
    </div>

    <img
      src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
      className="w-10 h-10 rounded-full border border-gray-500"
    />

    {/* Dropdown */}
    <div className="absolute right-0 top-full mt-2 w-40 bg-gray-800/90 border border-gray-700 rounded-xl shadow-lg opacity-0 scale-95 
            group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 origin-top-right backdrop-blur-lg">
      <button
        onClick={handleLogout}
        className="w-full text-left px-5 py-3 text-gray-200 hover:bg-gray-700/70 rounded-xl text-sm font-medium"
      >
        🚪 Logout
      </button>
    </div>
  </div>
</header>


      {/* MAIN */}
      <main className="p-8 space-y-10">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <SummaryCard label="Total Sales" value={`₹${totalSales.toFixed(2)}`} />
          <SummaryCard label="Orders Processed" value={todaySales.length} />
          <SummaryCard label="Avg. Bill Value" value={`₹${avgBill.toFixed(2)}`} />
          <SummaryCard label="Peak Hour" value={`${peakHour}:00`} />
        </div>

        {/* Chart */}
        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow-xl">
          {todaySales.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              No sales data available yet. Start a new sale to see insights.
            </div>
          ) : (
            <canvas ref={chartRef} className="w-full h-80"></canvas>
          )}
        </div>

        {/* Transactions Table */}
        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-xl font-semibold text-amber-400 mb-4">🧾 Today’s Transactions</h3>

          {todaySales.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No sales recorded yet today.</p>
              <a
                href="/pos/start-sale"
                className="text-amber-400 underline hover:text-amber-300 mt-2 inline-block"
              >
                Start a new sale →
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-700 text-gray-300">
                    <th className="py-3 px-4">Bill ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Payment Method</th>
                    <th className="py-3 px-4">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {todaySales.map((s, i) => (
                    <tr key={i} className="border-b border-gray-700 text-gray-300 hover:bg-gray-700/40">
                      <td className="py-3 px-4">{s.billId}</td>
                      <td className="py-3 px-4">{s.customer || "Walk-in"}</td>
                      <td className="py-3 px-4">₹{s.amount}</td>
                      <td className="py-3 px-4">{s.method}</td>
                      <td className="py-3 px-4">
                        {new Date(s.time).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 text-center shadow-lg">
      <h3 className="text-lg text-gray-400">{label}</h3>
      <p className="text-3xl font-bold text-amber-400 mt-2">{value}</p>
    </div>
  );
}
