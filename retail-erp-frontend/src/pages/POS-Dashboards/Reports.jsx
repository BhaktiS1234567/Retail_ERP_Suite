import React, { useState } from "react";

export default function Reports() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const reportData = {
    totalSales: 50000,
    cashSales: 25000,
    digitalSales: 25000,
    discount: 2000,
    tax: 3000,
  };

  const transactions = [
    { id: 1, invoice: "INV-1012", amount: 1450, mode: "UPI", date: "2025-01-12" },
    { id: 2, invoice: "INV-1013", amount: 780, mode: "Cash", date: "2025-01-13" },
    { id: 3, invoice: "INV-1014", amount: 2550, mode: "Card", date: "2025-01-13" },
  ];

  return (
    <div className="space-y-10">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-amber-600">📊 Sales Summary / Reports</h1>

      {/* Summary Box */}
      <div className="bg-gray-50 p-6 rounded-lg shadow grid md:grid-cols-2 gap-6">
        {/* Left Summary */}
        <div className="text-lg space-y-1">
          <p>
            Total Sales: <strong>₹{reportData.totalSales}</strong>
          </p>
          <p>Cash Sales: ₹{reportData.cashSales}</p>
          <p>Digital Sales: ₹{reportData.digitalSales}</p>
          <p>Discounts Given: ₹{reportData.discount}</p>
          <p>Taxes Collected: ₹{reportData.tax}</p>
        </div>

        {/* Filters */}
        <div>
          <label className="block text-sm mb-1 font-medium">Date Range:</label>

          <div className="flex gap-3">
            <input
              type="date"
              className="border p-2 rounded w-full"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
            <input
              type="date"
              className="border p-2 rounded w-full"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <button className="mt-4 bg-amber-600 text-white px-6 py-2 rounded hover:bg-amber-700">
            Filter
          </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">Invoice</th>
              <th className="p-3 border">Amount</th>
              <th className="p-3 border">Mode</th>
              <th className="p-3 border">Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="text-center hover:bg-gray-50">
                <td className="p-3 border">{t.invoice}</td>
                <td className="p-3 border">₹{t.amount}</td>
                <td className="p-3 border">{t.mode}</td>
                <td className="p-3 border">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
