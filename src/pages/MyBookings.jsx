import React, { useEffect, useState } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(data);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>MY BOOKINGS</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b, index) => (
          <div
            key={index}
            style={{
              marginTop: 15,
              padding: 15,
              border: "1px solid #ccc",
              borderRadius: 10,
              background: "#f9f9f9"
            }}
          >
            <h3>{b.turf}</h3>

            {b.sport && (
              <p>
                <strong>Sport:</strong> {b.sport}
              </p>
            )}

            <p>
              <strong>Date:</strong> {b.date}
            </p>

            <p>
              <strong>Time:</strong> {b.time}
            </p>

            <p>
              <strong>Kits:</strong>{" "}
              {Array.isArray(b.kits) && b.kits.length > 0
                ? b.kits.join(", ")
                : "No kit selected"}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
