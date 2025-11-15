import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅

export default function InventoryStatus() {
      const { currentUser, logout } = useAuth(); // ✅ get user & logout from context
  const navigate = useNavigate();
  const [openManualUpdateModal, setOpenManualUpdateModal] = useState(false);

  const [manualForm, setManualForm] = useState({
    id: "",
    quantity: "",
    notes: "",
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

  const [products, setProducts] = useState([
    {
      id: "P001",
      name: "Blue T-Shirt",
      category: "Clothing",
      stock: 48,
      price: 499,
      soldToday: 6,
      lastUpdated: "03-Nov-2025",
    },
    {
      id: "P002",
      name: "Black Shoes",
      category: "Footwear",
      stock: 5,
      price: 1299,
      soldToday: 2,
      lastUpdated: "03-Nov-2025",
    },
    {
      id: "P003",
      name: "Red Dress",
      category: "Apparel",
      stock: 0,
      price: 1599,
      soldToday: 1,
      lastUpdated: "03-Nov-2025",
    },
  ]);



  const [summary, setSummary] = useState({
    totalProducts: 0,
    lowStock: 0,
    outOfStock: 0,
  });

  const [alerts, setAlerts] = useState([]);

  // Calculate summary
  useEffect(() => {
    const total = products.length;
    const low = products.filter((p) => p.stock <= 10 && p.stock > 0).length;
    const out = products.filter((p) => p.stock === 0).length;

    const alertMsgs = products
      .filter((p) => p.stock <= 10)
      .map((p) =>
        p.stock === 0
          ? `❌ Out of stock: ${p.name}`
          : `⚠️ Low stock: ${p.name} (Qty: ${p.stock})`
      );

    setSummary({ totalProducts: total, lowStock: low, outOfStock: out });
    setAlerts(alertMsgs);
  }, [products]);

  // Handle Update Stock
  const updateStock = () => {
    const index = products.findIndex((p) => p.id === manualForm.id);

    if (index === -1) {
      alert("❌ Product not found!");
      return;
    }

    const updated = [...products];
    updated[index].stock = Math.max(
      0,
      updated[index].stock + Number(manualForm.quantity)
    );
    updated[index].lastUpdated = new Date().toLocaleDateString();

    setProducts(updated);
    setOpenManualUpdateModal(false);
    setManualForm({ id: "", quantity: "", notes: "" });

    alert("✅ Stock updated successfully!");
  };

  return (
    <div className="bg-[#0f172a] text-gray-100 min-h-screen p-8">

{/* HEADER */}
<header className="flex justify-between items-center px-8 py-4 bg-gray-800/60 backdrop-blur-md shadow-md sticky top-0 z-50 fade-in">

  {/* LEFT TITLE */}
  <h1 className="text-3xl font-bold text-amber-400 flex items-center gap-3">
    <span>📦</span>
    <span>Quick Inventory Status</span>
  </h1>

  {/* RIGHT USER + MANUAL UPDATE BUTTON */}
  <div className="flex items-center gap-4">

    {/* USER SECTION */}
    <div className="relative group bg-gray-700/40 px-4 py-2 rounded-full flex items-center space-x-4 cursor-pointer">

      <div className="text-right">
        <p className="text-sm text-gray-300 font-medium">Welcome</p>
        <p className="font-semibold text-white">{username}</p>
      </div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
        className="w-10 h-10 rounded-full border border-gray-500"
      />

      {/* Dropdown */}
      <div className="absolute right-0 top-full mt-2 w-40 bg-gray-800/90 
                      border border-gray-700 rounded-xl shadow-lg 
                      opacity-0 scale-95 group-hover:opacity-100 
                      group-hover:scale-100 transition-all duration-300 
                      origin-top-right backdrop-blur-lg">
        <button
          onClick={handleLogout}
          className="w-full text-left px-5 py-3 text-gray-200 hover:bg-gray-700/70 rounded-xl text-sm font-medium"
        >
          🚪 Logout
        </button>
      </div>

    </div>
  </div>
</header>


      {/* SUMMARY CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 fade-in">
        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg hover:scale-105 transition">
          <p className="text-sm text-gray-400 mb-2">Total Products</p>
          <h2 className="text-3xl font-bold text-white">{summary.totalProducts}</h2>
        </div>

        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg hover:scale-105 transition">
          <p className="text-sm text-gray-400 mb-2">Low Stock</p>
          <h2 className="text-3xl font-bold text-yellow-400">{summary.lowStock}</h2>
        </div>

        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg hover:scale-105 transition">
          <p className="text-sm text-gray-400 mb-2">Out of Stock</p>
          <h2 className="text-3xl font-bold text-red-500">{summary.outOfStock}</h2>
        </div>

        <div className="bg-gray-800/40 p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg hover:scale-105 transition">
          <p className="text-sm text-gray-400 mb-2">Auto Sync</p>
          <h2 className="text-3xl font-bold text-green-400">Active ✅</h2>
        </div>
      </section>

      {/* ALERT BOX */}
      {alerts.length > 0 && (
        <div className="bg-gray-800/50 border border-amber-500/30 rounded-2xl p-5 mt-8 backdrop-blur-md fade-in shadow">
          <h2 className="text-lg font-semibold text-amber-400 mb-3">
            ⚠️ Smart Stock Alerts
          </h2>

          {alerts.map((msg, i) => (
            <p key={i} className="text-sm text-red-400 mb-1">
              {msg}
            </p>
          ))}
        </div>
      )}

      {/* INVENTORY TABLE */}
      <section className="bg-gray-800/40 border border-gray-700 rounded-2xl shadow-xl p-6 mt-10 fade-in overflow-x-auto">
<div className="flex justify-between items-center mb-5">
  <h2 className="text-2xl font-semibold text-amber-400 flex items-center gap-2">
    <span>🗂️</span>
    <span>Inventory Overview</span>
  </h2>

  <button
    onClick={() => setOpenManualUpdateModal(true)}
    className="bg-amber-500 hover:bg-amber-600 px-5 py-2 rounded-xl font-semibold text-white shadow-md hover:scale-105 transition"
  >
    ✏️ Manual Update
  </button>
</div>


        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-gray-900/60">
            <tr>
              <th className="p-3 border-b border-gray-700">Product</th>
              <th className="p-3 border-b border-gray-700">Category</th>
              <th className="p-3 border-b border-gray-700">Stock</th>
              <th className="p-3 border-b border-gray-700">Price</th>
              <th className="p-3 border-b border-gray-700">Sold Today</th>
              <th className="p-3 border-b border-gray-700">Last Updated</th>
              <th className="p-3 border-b border-gray-700">Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-700/30 transition">
                <td className="p-3 border-b border-gray-700">{p.name}</td>
                <td className="p-3 border-b border-gray-700">{p.category}</td>
                <td className="p-3 border-b border-gray-700">{p.stock}</td>
                <td className="p-3 border-b border-gray-700">₹{p.price}</td>
                <td className="p-3 border-b border-gray-700">{p.soldToday}</td>
                <td className="p-3 border-b border-gray-700">{p.lastUpdated}</td>

                <td
                  className={`p-3 border-b border-gray-700 font-semibold ${
                    p.stock === 0
                      ? "text-red-400"
                      : p.stock <= 10
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {p.stock === 0
                    ? "Out of Stock"
                    : p.stock <= 10
                    ? "Low Stock"
                    : "In Stock"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* MODAL */}
      {openManualUpdateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900/90 border border-gray-700 rounded-2xl p-8 w-full max-w-md shadow-xl relative">

            <button
              onClick={() => setOpenManualUpdateModal(false)}
              className="absolute top-2 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>

            <h2 className="text-2xl font-semibold text-amber-400 mb-6">
              ✏️ Manual Stock Update
            </h2>

            <label className="text-sm text-gray-300">Product ID</label>
            <input
              type="text"
              value={manualForm.id}
              onChange={(e) =>
                setManualForm({ ...manualForm, id: e.target.value })
              }
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2 mb-3"
            />

            <label className="text-sm text-gray-300">Add / Remove Quantity</label>
            <input
              type="number"
              value={manualForm.quantity}
              onChange={(e) =>
                setManualForm({ ...manualForm, quantity: e.target.value })
              }
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2 mb-3"
            />

            <label className="text-sm text-gray-300">Reason / Notes</label>
            <input
              type="text"
              value={manualForm.notes}
              onChange={(e) =>
                setManualForm({ ...manualForm, notes: e.target.value })
              }
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2 mb-5"
            />

            <button
              onClick={updateStock}
              className="bg-amber-500 hover:bg-amber-600 w-full py-3 rounded-xl font-semibold text-white shadow-lg hover:scale-105 transition"
            >
              💾 Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
