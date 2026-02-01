import React, { useState } from "react";
import "../styles/booking.scss";
import { useNavigate, useParams } from "react-router-dom";
import { turfs } from "../data/turfs";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const turf = turfs.find(t => t.id === Number(id));

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [sport, setSport] = useState("");
  const [selectedKits, setSelectedKits] = useState([]);

  const handleKitChange = (kit) => {
    setSelectedKits(prev =>
      prev.includes(kit)
        ? prev.filter(k => k !== kit)
        : [...prev, kit]
    );
  };

  const handleBooking = () => {
    if (!date || !time || !sport) {
      alert("Select date, time and sport");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

    bookings.push({
      turf: turf.name,
      sport,
      date,
      time,
      kits: selectedKits
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    navigate("/mybookings");
  };

  return (
    <div className="booking-container">
      <h2>Book: {turf.name}</h2>

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
      />

      <select onChange={(e) => setTime(e.target.value)}>
        <option value="">Select Time</option>
        <option>6AM - 7AM</option>
        <option>7AM - 8AM</option>
        <option>5PM - 6PM</option>
        <option>6PM - 7PM</option>
      </select>

      {/* SPORT SELECTION */}
      <select
        onChange={(e) => {
          setSport(e.target.value);
          setSelectedKits([]);
        }}
      >
        <option value="">Select Sport</option>
        {Object.keys(turf.sports).map((s, index) => (
          <option key={index} value={s}>
            {s.toUpperCase()}
          </option>
        ))}
      </select>

      {/* KIT SELECTION */}
      {sport && (
        <>
          <h3>Available Kits</h3>
          {turf.sports[sport].map((kit, index) => (
            <label key={index} style={{ display: "block" }}>
              <input
                type="checkbox"
                onChange={() => handleKitChange(kit)}
              />
              {kit}
            </label>
          ))}
        </>
      )}

      <button onClick={handleBooking}>
        Confirm Booking
      </button>
    </div>
  );
}
