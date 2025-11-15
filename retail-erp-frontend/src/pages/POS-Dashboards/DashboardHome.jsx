export default function DashboardHome() {
  return (
    <section className="space-y-10">
      {/* Title + Description */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-800 mb-3">
          Welcome to Retail ERP Suite POS
        </h1>
        <p className="text-gray-600 max-w-3xl">
          Gain a quick insight into your store’s performance — monitor sales,
          customers, inventory, and revenue trends in one unified dashboard.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-amber-100 to-yellow-50 p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">Total Sales</p>
          <h2 className="text-3xl font-bold text-amber-700 mt-2">₹52,450</h2>
          <p className="text-sm text-gray-500 mt-1">+12% vs last week</p>
        </div>

        <div className="bg-gradient-to-br from-orange-100 to-amber-50 p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">Today's Bills</p>
          <h2 className="text-3xl font-bold text-orange-700 mt-2">38</h2>
          <p className="text-sm text-gray-500 mt-1">Active checkouts today</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-100 to-amber-50 p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">Inventory Items</p>
          <h2 className="text-3xl font-bold text-yellow-700 mt-2">1,245</h2>
          <p className="text-sm text-gray-500 mt-1">Low stock: 12 items</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-100 p-6 rounded-xl shadow hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">Total Customers</p>
          <h2 className="text-3xl font-bold text-amber-700 mt-2">856</h2>
          <p className="text-sm text-gray-500 mt-1">+25 new this week</p>
        </div>
      </div>

      {/* Weekly Sales Overview */}
      <div className="bg-white border border-gray-200 rounded-xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">
            📊 Weekly Sales Overview
          </h3>

          <select className="border rounded p-2 text-sm">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>

        {/* Chart Placeholder */}
        <div className="w-full h-64 bg-gradient-to-b from-amber-50 to-yellow-100 rounded-lg flex items-end justify-between p-6">
          <div className="w-10 bg-amber-400 h-[50%] rounded-t-lg"></div>
          <div className="w-10 bg-amber-500 h-[80%] rounded-t-lg"></div>
          <div className="w-10 bg-orange-400 h-[70%] rounded-t-lg"></div>
          <div className="w-10 bg-yellow-400 h-[90%] rounded-t-lg"></div>
          <div className="w-10 bg-amber-300 h-[60%] rounded-t-lg"></div>
          <div className="w-10 bg-orange-300 h-[75%] rounded-t-lg"></div>
          <div className="w-10 bg-yellow-500 h-[85%] rounded-t-lg"></div>
        </div>
      </div>

      {/* Recent Sales Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          🧾 Recent Sales Transactions
        </h3>

        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-2 text-left">Invoice No</th>
              <th className="p-2 text-left">Customer</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Payment Mode</th>
              <th className="p-2 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b hover:bg-amber-50 transition">
              <td className="p-2">INV-1024</td>
              <td className="p-2">Aarav Shah</td>
              <td className="p-2">₹1,250</td>
              <td className="p-2">UPI</td>
              <td className="p-2">Nov 3, 2025</td>
            </tr>

            <tr className="border-b hover:bg-amber-50 transition">
              <td className="p-2">INV-1023</td>
              <td className="p-2">Neha Patel</td>
              <td className="p-2">₹2,850</td>
              <td className="p-2">Cash</td>
              <td className="p-2">Nov 3, 2025</td>
            </tr>

            <tr className="border-b hover:bg-amber-50 transition">
              <td className="p-2">INV-1022</td>
              <td className="p-2">Rahul Verma</td>
              <td className="p-2">₹1,620</td>
              <td className="p-2">Card</td>
              <td className="p-2">Nov 2, 2025</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
