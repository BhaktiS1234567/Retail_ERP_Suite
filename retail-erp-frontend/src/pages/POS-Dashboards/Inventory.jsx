import React, { useState } from "react";

export default function Inventory() {
  const [search, setSearch] = useState("");

  // Combined Inventory Data
  const products = [
    {
      id: "P1001",
      name: "Shoes",
      category: "Footwear",
      stock: 20,
      sold: 5,
      updated: "Today",
    },
    {
      id: "P1002",
      name: "Shirt",
      category: "Clothing",
      stock: 12,
      sold: 3,
      updated: "Yesterday",
    },
    {
      id: "P1003",
      name: "Watch",
      category: "Accessories",
      stock: 0,
      sold: 10,
      updated: "2 Days Ago",
    },
  ];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Title Row */}
      <h1 className="text-3xl font-bold text-amber-600">📦 Inventory Update</h1>

      {/* Search Box */}
      <div className="bg-white shadow rounded-lg p-4">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
      </div>

      {/* Inventory Table */}
      <div className="bg-white shadow rounded-lg p-6">
        <table className="w-full bg-gray-50 rounded-lg shadow overflow-hidden text-sm border-collapse">
          <thead className="bg-gray-200 text-gray-800">
            <tr>
              <th className="p-3 border">Product ID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Stock</th>
              <th className="p-3 border">Sold</th>
              <th className="p-3 border">Last Updated</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p, idx) => (
              <tr key={idx} className="text-center hover:bg-gray-100">
                <td className="p-3 border">{p.id}</td>
                <td className="p-3 border">{p.name}</td>
                <td className="p-3 border">{p.category}</td>

                <td
                  className={`p-3 border font-semibold ${
                    p.stock === 0
                      ? "text-red-600"
                      : p.stock <= 5
                      ? "text-orange-600"
                      : "text-green-600"
                  }`}
                >
                  {p.stock}
                </td>

                <td className="p-3 border">{p.sold}</td>
                <td className="p-3 border">{p.updated}</td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-4 text-gray-500 border"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
