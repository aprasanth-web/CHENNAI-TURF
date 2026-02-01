import "../styles/auth.scss";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (
      name === "" ||
      dob === "" ||
      phone === "" ||
      email === "" ||
      password === ""
    ) {
      alert("Fill all fields");
      return;
    }

    // Future backend use
    console.log({ name, dob, phone, email, password });

    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Full Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="date"
        onChange={(e) => setDob(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Phone Number"
        maxLength="10"
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSignup}>Signup</button>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
