import React, { useState } from "react";

export default function Payment() {
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [received, setReceived] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [notes, setNotes] = useState("");

  // Replace later with actual total passed from Billing Page
  const grandTotal = 1000;

  const change = paymentMethod === "Cash"
    ? Math.max(0, received - grandTotal)
    : 0;

  const handleConfirm = () => {
    if (paymentMethod === "Cash" && Number(received) < grandTotal) {
      alert("Received amount is less than the grand total.");
      return;
    }

    alert("Payment Successful! Generating Invoice...");
  };

  return (
    <section className="space-y-6">
      {/* Title */}
      <h2 className="text-2xl font-bold text-amber-600">💰 Payment Screen</h2>

      {/* Container */}
      <div className="bg-gray-50 p-6 rounded-lg shadow grid gap-4 max-w-lg">
        
        {/* Grand Total */}
        <input
          type="text"
          value={`₹${grandTotal}`}
          readOnly
          className="border p-2 rounded bg-white font-semibold"
          placeholder="Grand Total"
        />

        {/* Payment Mode */}
        <select
          className="border p-2 rounded"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option>Cash</option>
          <option>Card</option>
          <option>UPI</option>
          <option>Wallet</option>
        </select>

        {/* Received Amount */}
        <input
          type="number"
          placeholder="Received Amount"
          className="border p-2 rounded"
          value={received}
          onChange={(e) => setReceived(e.target.value)}
          disabled={paymentMethod !== "Cash"}
        />

        {/* Change */}
        <input
          type="text"
          value={
            paymentMethod === "Cash" ? `₹${change}` : "N/A"
          }
          className="border p-2 rounded bg-white"
          placeholder="Change to Return"
          readOnly
        />

        {/* Transaction ID */}
        <input
          type="text"
          placeholder="Transaction ID (if digital)"
          className="border p-2 rounded"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          disabled={paymentMethod === "Cash"}
        />

        {/* Notes */}
        <textarea
          placeholder="Notes (optional)"
          className="border p-2 rounded"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        ></textarea>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          className="bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition"
        >
          Confirm & Generate Invoice 🧾
        </button>
      </div>
    </section>
  );
}
