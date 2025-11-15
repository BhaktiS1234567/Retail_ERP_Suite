import React, { useState } from "react";

export default function Billing() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // Dummy Products
  const products = [
    { id: 1, name: "Coca Cola", price: 40 },
    { id: 2, name: "Pepsi", price: 35 },
    { id: 3, name: "Milk Packet", price: 50 },
    { id: 4, name: "Chips Packet", price: 20 },
    { id: 5, name: "Bread", price: 30 },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Add to Cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Update Quantity
  const updateQty = (id, change) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Remove Item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Total Price
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold text-amber-600">
        💳 New Sale / Billing Screen
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* PRODUCT SECTION */}
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            🛒 Product Section
          </h3>

          <div className="grid gap-4 text-sm">
            {/* Search Bar */}
            <input
              type="text"
              placeholder="Search Product / Scan Barcode"
              className="border p-2 rounded w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Product List */}
            <div className="grid gap-2 max-h-60 overflow-y-auto pr-2">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3 border bg-white rounded flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-gray-600 text-sm">₹{product.price}</p>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="bg-amber-500 text-white px-4 py-1 rounded hover:bg-amber-600 transition"
                  >
                    ➕ Add
                  </button>
                </div>
              ))}
            </div>

            {/* Manual Inputs */}
            <input type="text" placeholder="Product ID" className="border p-2 rounded w-full" />
            <input type="text" placeholder="Product Name" className="border p-2 rounded w-full" />
            <input type="number" placeholder="Unit Price" className="border p-2 rounded w-full" />
            <input type="number" placeholder="Quantity" className="border p-2 rounded w-full" />
            <input type="number" placeholder="Discount %" className="border p-2 rounded w-full" />
            <input type="number" placeholder="Tax %" className="border p-2 rounded w-full" />

            <button className="bg-amber-500 text-white rounded py-2 font-semibold hover:bg-amber-600 transition">
              ➕ Add to Cart
            </button>
          </div>
        </div>

        {/* CART SECTION */}
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">🧾 Cart</h3>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-200 text-gray-700">
                <tr>
                  <th className="p-2">Product</th>
                  <th className="p-2">Qty</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Discount</th>
                  <th className="p-2">Total</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-2">{item.name}</td>

                    <td className="p-2 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, +1)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        +
                      </button>
                    </td>

                    <td className="p-2">₹{item.price}</td>
                    <td className="p-2">5%</td>

                    <td className="p-2 font-semibold">
                      ₹{item.price * item.qty}
                    </td>

                    <td
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-red-500 cursor-pointer"
                    >
                      ✖
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Totals */}
          <div className="mt-6 text-right space-y-1 text-sm">
            <p>Subtotal: ₹{subtotal}</p>
            <p>Tax (5%): ₹{tax.toFixed(2)}</p>

            <p className="font-semibold text-lg text-amber-700">
              Grand Total: ₹{grandTotal.toFixed(2)}
            </p>
          </div>

          <button className="mt-6 w-full bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition">
            Proceed to Payment ➜
          </button>
        </div>
      </div>
    </section>
  );
}
