import React, { useState } from "react";
import { Button, Divider, TextField, Typography } from "@mui/material";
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
      <Typography variant="h6">Login</Typography>
      <form onSubmit={handleLogin} style={{ maxWidth: "350px", marginBottom: "20px" }}>
        <TextField
          label="Login Name"
          size="small"
          margin="dense"
          fullWidth
          value={loginName}
          onChange={(e) => setLoginName(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          size="small"
          margin="dense"
          fullWidth
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
        />
        {loginError && (
          <Typography color="error" variant="body2" style={{ marginTop: "4px" }}>
            {loginError}
          </Typography>
        )}
        <Button type="submit" variant="contained" style={{ marginTop: "8px" }}>
          Login
        </Button>
      </form>

      <Divider style={{ marginBottom: "16px" }} />

      <Typography variant="h6">Register</Typography>
      <form onSubmit={handleRegister} style={{ maxWidth: "350px" }}>
        <TextField
          label="Login Name"
          size="small"
          margin="dense"
          fullWidth
          value={regLoginName}
          onChange={(e) => setRegLoginName(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          size="small"
          margin="dense"
          fullWidth
          value={regPassword}
          onChange={(e) => setRegPassword(e.target.value)}
        />
        <TextField
          label="Confirm Password"
          type="password"
          size="small"
          margin="dense"
          fullWidth
          value={regConfirmPassword}
          onChange={(e) => setRegConfirmPassword(e.target.value)}
        />
        <TextField
          label="First Name"
          size="small"
          margin="dense"
          fullWidth
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <TextField
          label="Last Name"
          size="small"
          margin="dense"
          fullWidth
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <TextField
          label="Location"
          size="small"
          margin="dense"
          fullWidth
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <TextField
          label="Occupation"
          size="small"
          margin="dense"
          fullWidth
          value={occupation}
          onChange={(e) => setOccupation(e.target.value)}
        />
        <TextField
          label="Description"
          size="small"
          margin="dense"
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {regError && (
          <Typography color="error" variant="body2" style={{ marginTop: "4px" }}>
            {regError}
          </Typography>
        )}
        {regMessage && (
          <Typography variant="body2" style={{ color: "green", marginTop: "4px" }}>
            {regMessage}
          </Typography>
        )}
        <Button type="submit" variant="contained" style={{ marginTop: "8px" }}>
          Register Me
        </Button>
      </form>
    </div>
  );
}

export default LoginRegister;
