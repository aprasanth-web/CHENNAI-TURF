import React, { useState } from "react";
import "../styles/auth.scss";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [loginId, setLoginId] = useState(""); // email or phone
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (loginId === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    // Future backend check:
    // loginId can be email or phone number
    console.log({ loginId, password });

    navigate("/home");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Email or Phone Number"
        onChange={(e) => setLoginId(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
