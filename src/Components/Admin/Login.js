import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPasswordHint, setShowPasswordHint] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username === "ChronoMile's" && password === "ChronoBuild@2023") {
      alert("Login successful!");
    } else {
      setShowPasswordHint(true);
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setShowPasswordHint(false);
  };
  const Navigate = useNavigate();

  const navigateonclicklogin = () => {
    Navigate("/Admin");
  };

  return (
    <div>
      <div className="Admin-login-container">
        <h1 className="admin-login-heading">Admin Login</h1>
        <form onSubmit={handleSubmit} id="adminLoginForm">
          <div className="admin-login-form-group">
            <label htmlFor="username" className="admin-login-label">
              Username:
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="admin-login-text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              className="admin-login-password"
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </div>
          <button
            type="submit"
            className="admin-login-btn"
            onClick={navigateonclicklogin}
          >
            Login
          </button>
        </form>

        {showPasswordHint && (
          <label id="passwordhint" className="admin-password-hint">
            Password-Hint: Birth-Year
          </label>
        )}
      </div>
    </div>
  );
}

export default Login;
