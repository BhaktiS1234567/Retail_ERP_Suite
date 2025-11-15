import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅

export default function PastBills() {
  const { currentUser, logout } = useAuth(); // ✅ get user & logout from context
  const navigate = useNavigate();

  const [allBills, setAllBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);

  const [filters, setFilters] = useState({
    billId: "",
    customer: "",
    dateFrom: "",
    dateTo: "",
  });



    // ========== Dynamic User Info ==========
  const username =
    currentUser?.name ||
    currentUser?.email?.split("@")[0] ||
    localStorage.getItem("username") ||
    "User";

    const handleLogout = () => {
  logout();
  setTimeout(() => navigate("/billing-pos"), 200);
};
  // Load bills from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("salesHistory")) || [];

    const fallback = [
      {
        id: "B001",
        date: "2025-11-03",
        customer: "Amit Sharma",
        total: 2450,
        paymentMode: "UPI",
        items: [
          { name: "Shirt", qty: 2, price: 800 },
          { name: "Shoes", qty: 1, price: 850 },
        ],
      },
      {
        id: "B002",
        date: "2025-11-03",
        customer: "Neha Patel",
        total: 1200,
        paymentMode: "Cash",
        items: [{ name: "Dress", qty: 1, price: 1200 }],
      },
    ];

    const data = saved.length ? saved : fallback;

    setAllBills(data);
    setFilteredBills(data);
  }, []);

  // Filter Logic
  const filterBills = () => {
    const filtered = allBills.filter((bill) => {
      const matchId = filters.billId
        ? bill.id.toLowerCase().includes(filters.billId.toLowerCase())
        : true;

      const matchCustomer = filters.customer
        ? bill.customer?.toLowerCase().includes(filters.customer.toLowerCase())
        : true;

      const matchFrom = filters.dateFrom
        ? new Date(bill.date) >= new Date(filters.dateFrom)
        : true;

      const matchTo = filters.dateTo
        ? new Date(bill.date) <= new Date(filters.dateTo)
        : true;

      return matchId && matchCustomer && matchFrom && matchTo;
    });

    setFilteredBills(filtered);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-200 flex flex-col fade-in">

{/* HEADER */}
<header className="flex justify-between items-center px-8 py-4 bg-gray-800/60 backdrop-blur-md shadow-md sticky top-0 z-50">

  {/* Page Title */}
  <h1 className="text-2xl font-bold text-amber-400">🧾 Search Past Bills</h1>

  {/* USER PROFILE + DROPDOWN */}
  <div className="relative group bg-gray-700/40 px-4 py-2 rounded-full flex items-center space-x-4 cursor-pointer shadow-md">

    <div className="text-right">
      <p className="text-sm text-gray-300 font-medium">Welcome</p>
      <p className="font-semibold text-white">{username}</p>
    </div>

    <img
      src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
      className="w-10 h-10 rounded-full border border-gray-500"
    />

    {/* DROPDOWN MENU */}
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
      <main className="flex-grow px-8 py-6">

        {/* Search Filters */}
        <div className="bg-gray-800/40 border border-gray-700 p-6 rounded-2xl shadow-lg mb-8 fade-in">
          <h2 className="text-xl font-semibold mb-4 text-amber-300">
            🔍 Search Filters
          </h2>

          <div className="flex flex-wrap gap-4 items-end">
            <InputField
              label="Bill ID"
              value={filters.billId}
              onChange={(e) => setFilters({ ...filters, billId: e.target.value })}
            />

            <InputField
              label="Customer Name"
              value={filters.customer}
              onChange={(e) => setFilters({ ...filters, customer: e.target.value })}
            />

            <InputField
              label="Date From"
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
            />

            <InputField
              label="Date To"
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
            />

            <button
              onClick={filterBills}
              className="bg-amber-500 hover:bg-amber-600 px-6 py-2 rounded-md font-semibold text-white mt-1"
            >
              Search
            </button>
          </div>
        </div>

        {/* Bills Table */}
        <div className="overflow-x-auto bg-gray-800/40 border border-gray-700 p-6 rounded-2xl shadow-lg fade-in">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700 text-gray-300">
                <th className="py-3 px-4">Bill ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Amount (₹)</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBills.length > 0 ? (
                filteredBills.map((bill) => (
                  <tr
                    key={bill.id}
                    className="border-b border-gray-700 hover:bg-gray-700/40 transition"
                  >
                    <td className="py-3 px-4">{bill.id}</td>
                    <td className="py-3 px-4">{bill.date}</td>
                    <td className="py-3 px-4">{bill.customer || "Walk-in"}</td>
                    <td className="py-3 px-4">{bill.total.toFixed(2)}</td>
                    <td className="py-3 px-4">{bill.paymentMode}</td>

                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => setSelectedBill(bill)}
                        className="text-amber-400 hover:text-amber-300 font-semibold"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-400"
                  >
                    No bills found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* MODAL */}
      {selectedBill && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 fade-in">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 w-full max-w-lg relative">

            <button
              onClick={() => setSelectedBill(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>

            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              Invoice Details
            </h3>

            <p><strong>Bill ID:</strong> {selectedBill.id}</p>
            <p><strong>Date:</strong> {selectedBill.date}</p>
            <p>
              <strong>Customer:</strong>{" "}
              {selectedBill.customer || "Walk-in Customer"}
            </p>
            <p><strong>Payment:</strong> {selectedBill.paymentMode}</p>

            <p className="mt-2">
              <strong>Total:</strong> ₹{selectedBill.total.toFixed(2)}
            </p>

            <h4 className="mt-4 mb-2 font-semibold text-gray-300">Items:</h4>
            <ul className="list-disc list-inside text-gray-400 space-y-1 max-h-48 overflow-y-auto">
              {selectedBill.items.map((item) => (
                <li key={item.name}>
                  {item.name} — {item.qty} × ₹{item.price}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end gap-3">
              <button className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-md text-gray-200">
                🖨️ Print
              </button>

              <button
                onClick={() => setSelectedBill(null)}
                className="bg-amber-500 hover:bg-amber-600 px-4 py-2 rounded-md text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Input Component
function InputField({ label, value, onChange, type = "text" }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="px-3 py-2 rounded-md bg-gray-700 text-gray-100 border border-gray-600"
      />
    </div>
  );
}
