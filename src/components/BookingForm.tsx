"use client";

import { useState } from "react";
import { purchaseTickets } from "../services/api";

export default function BookingForm({ eventId }: { eventId: string }) {
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const bookTickets = async () => {
    const res = await purchaseTickets(eventId, {
      sectionName: "Section A",
      rowName: "Row 1",
      quantity,
    });

    if (res.success) {
      setMessage(
        res.groupDiscount
          ? "🎉 Group Discount Applied!"
          : "✅ Booking Successful",
      );
    } else {
      setMessage(res.message || "❌ Booking failed");
    }
  };

  return (
    <div className="bg-white p-5 rounded shadow mt-6">
      <h3 className="font-semibold mb-3">Book Tickets</h3>

      <input
        type="number"
        value={quantity}
        min={1}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border p-2 w-full mb-3"
      />

      <button
        onClick={bookTickets}
        className="bg-indigo-600 text-white px-4 py-2 w-full rounded"
      >
        Book Now
      </button>

      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}
