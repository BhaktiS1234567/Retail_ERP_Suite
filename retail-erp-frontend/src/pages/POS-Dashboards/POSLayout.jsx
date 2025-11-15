import { Outlet, NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function POSLayout() {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen bg-gray-100">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-[#0f172a] text-gray-100 flex flex-col">

        {/* Header */}
        <div className="p-6 text-center border-b border-gray-700">
          <h2 className="text-xl font-bold text-amber-400">Retail ERP Suite</h2>
          <p className="text-gray-400 text-sm mt-1">POS Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 text-sm">

          <NavLink
            to="home"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            🏠 Dashboard Home
          </NavLink>

          <NavLink
            to="billing"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            💳 New Sale / Billing
          </NavLink>

          <NavLink
            to="payment"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            💰 Payment Screen
          </NavLink>

          <NavLink
            to="invoice"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            🧾 Invoice / Receipt
          </NavLink>

          <NavLink
            to="inventory"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            📦 Inventory Update
          </NavLink>

          <NavLink
            to="reports"
            className={({ isActive }) =>
              `w-full block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-amber-500/30 text-amber-300"
                  : "hover:bg-amber-500/20 text-gray-300"
              }`
            }
          >
            📊 Sales Summary / Reports
          </NavLink>
        </nav>

{/* Bottom Button */}
<div className="p-4 border-t border-gray-700">
  <button
    className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition"
    onClick={() => navigate("/billing-pos")}   // <-- CHANGE HERE
  >
    Go to POS Dashboard
  </button>
</div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
