import { Link } from "react-router-dom";
import { turfs } from "../data/turfs";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>
        CHENNAI CITY TURFS
      </h1>

      <div style={{ textAlign: "right", marginBottom: 20 }}>
        <Link to="/mybookings" style={{ fontSize: 18 }}>
          📋 MY BOOKINGS
        </Link>
      </div>

      <div
        style={{
          margin:"2px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {turfs.map((turf) => (
          <div
            key={turf.id}
            style={{
              padding: 15,
              border: "1px solid #ddd",
              borderRadius: 10,
            }}
          >
            {/* IMAGE */}
            <img
              src={turf.image}
              alt={turf.name}
              style={{
                width: "100%",
                height: 150,
                borderRadius: 10,
                objectFit: "cover",
                marginBottom: 10,
              }}
            />

            {/* NAME */}
            <h3 style={{ marginBottom: 10 }}>{turf.name}</h3>

            {/* LOCATION */}
            <p style={{ fontSize: 14, color: "#555", marginBottom: 15 }}>
              {turf.location}
            </p>

            {/* BOOK BUTTON */}
            <Link to={`/booking/${turf.id}`}>
              <button
                style={{
                  padding: "8px 15px",
                  borderRadius: 8,
                  border: "1px solid black",
                  background: "white",
                }}
              >
                BOOK NOW
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}