import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { BASE_URL } from "../../lib/fetchModelData";

function LoginRegister({ onLogin }) {
  const navigate = useNavigate();

  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [regLoginName, setRegLoginName] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [occupation, setOccupation] = useState("");
  const [regMessage, setRegMessage] = useState("");
  const [regError, setRegError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError("");

    try {
      const response = await fetch(`${BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login_name: loginName,
          password: loginPassword,
        }),
      });

      if (!response.ok) {
        const msg = await response.text();
        setLoginError(msg || "Login failed");
        return;
      }

      const data = await response.json();
      const user = {
        _id: data._id,
        first_name: data.first_name,
        last_name: data.last_name,
        login_name: data.login_name,
      };
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(user));
      onLogin(user);
      navigate(`/users/${data._id}`);
    } catch (err) {
      setLoginError("Cannot connect to server");
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setRegError("");
    setRegMessage("");

    if (regPassword !== regConfirmPassword) {
      setRegError("Passwords do not match");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login_name: regLoginName,
          password: regPassword,
          first_name: firstName,
          last_name: lastName,
          location: location,
          description: description,
          occupation: occupation,
        }),
      });

      if (!response.ok) {
        const msg = await response.text();
        setRegError(msg || "Registration failed");
        return;
      }

      setRegMessage("Registration successful! Please login.");
      setRegLoginName("");
      setRegPassword("");
      setRegConfirmPassword("");
      setFirstName("");
      setLastName("");
      setLocation("");
      setDescription("");
      setOccupation("");
    } catch (err) {
      setRegError("Cannot connect to server");
    }
  }

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <div>
          <label>Login Name: </label>
          <input
            type="text"
            value={loginName}
            onChange={(e) => setLoginName(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Password: </label>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
        </div>
        {loginError && <p style={{ color: "red" }}>{loginError}</p>}
        <button type="submit" style={{ marginTop: "8px" }}>
          Login
        </button>
      </form>

      <hr style={{ margin: "16px 0" }} />

      <h3>Register</h3>
      <form onSubmit={handleRegister}>
        <div>
          <label>Login Name: </label>
          <input
            type="text"
            value={regLoginName}
            onChange={(e) => setRegLoginName(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Password: </label>
          <input
            type="password"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Confirm Password: </label>
          <input
            type="password"
            value={regConfirmPassword}
            onChange={(e) => setRegConfirmPassword(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>First Name: </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Last Name: </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Location: </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Occupation: </label>
          <input
            type="text"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "6px" }}>
          <label>Description: </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        {regError && <p style={{ color: "red" }}>{regError}</p>}
        {regMessage && <p style={{ color: "green" }}>{regMessage}</p>}
        <button type="submit" style={{ marginTop: "8px" }}>
          Register Me
        </button>
      </form>
    </div>
  );
}

export default LoginRegister;
