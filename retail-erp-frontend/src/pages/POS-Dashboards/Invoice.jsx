import React, { useRef } from "react";

export default function Invoice() {
  const printRef = useRef();

  const invoiceData = {
    invoiceId: "INV-1034",
    date: new Date().toLocaleDateString(),
    customer: "Walk-in Customer",

    items: [
      { name: "Product A", qty: 2, price: 250 },
      { name: "Product B", qty: 1, price: 450 },
      { name: "Product C", qty: 3, price: 120 },
    ],
  };

  const total = invoiceData.items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const printWindow = window.open("", "", "width=900,height=650");
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: Arial; padding: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            table, th, td { border: 1px solid #aaa; }
            th, td { padding: 10px; text-align: left; }
            h2 { margin-bottom: 5px; }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-amber-600">Invoice</h1>

      {/* Printable Section */}
      <div
        ref={printRef}
        className="bg-white shadow-lg rounded-xl p-6 border border-gray-200"
      >
        {/* Header */}
        <div className="border-b pb-3 mb-4">
          <h2 className="text-2xl font-bold text-amber-700">Retail ERP POS</h2>
          <p className="text-gray-600 text-sm">Shop Address, City, India</p>

          <div className="mt-3 text-sm space-y-1">
            <p>
              <strong>Invoice ID:</strong> {invoiceData.invoiceId}
            </p>
            <p>
              <strong>Date:</strong> {invoiceData.date}
            </p>
            <p>
              <strong>Customer:</strong> {invoiceData.customer}
            </p>
          </div>
        </div>

        {/* ITEMS */}
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-amber-100 text-amber-900">
              <th className="p-3 border">Item</th>
              <th className="p-3 border">Qty</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Total</th>
            </tr>
          </thead>

          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="p-3 border">{item.name}</td>
                <td className="p-3 border">{item.qty}</td>
                <td className="p-3 border">₹{item.price}</td>
                <td className="p-3 border font-semibold">
                  ₹{item.qty * item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Summary */}
        <div className="flex justify-end mt-6">
          <div className="text-right space-y-1">
            <p className="text-lg">
              <strong>Subtotal:</strong> ₹{total}
            </p>
            <p className="text-lg">
              <strong>GST (18%):</strong> ₹{(total * 0.18).toFixed(2)}
            </p>
            <p className="text-2xl font-bold text-amber-700 mt-2">
              Grand Total: ₹{(total * 1.18).toFixed(2)}
            </p>
          </div>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Thank you for shopping with us!
        </p>
      </div>

      {/* PRINT BUTTON */}
      <button
        onClick={handlePrint}
        className="w-full bg-amber-600 text-white py-3 text-lg rounded-xl font-semibold shadow hover:bg-amber-700 transition"
      >
        🖨️ Print Invoice
      </button>
    </div>
  );
}
