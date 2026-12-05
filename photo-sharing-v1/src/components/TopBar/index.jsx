import React, { useEffect, useRef, useState } from "react";
import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

import "./styles.css";
import fetchModel, { BASE_URL } from "../../lib/fetchModelData";

function TopBar({ currentUser, onLogout, onPhotoUploaded }) {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (!currentUser) {
      setTitle("");
      return;
    }

    const parts = location.pathname.split("/");
    const section = parts[1];
    const userId = parts[2];

    if ((section === "users" || section === "photos" || section === "comments") && userId) {
      fetchModel(`/api/user/${userId}`)
        .then((user) => {
          const name = `${user.first_name} ${user.last_name}`;
          if (section === "photos") {
            setTitle(`Photos of ${name}`);
          } else if (section === "comments") {
            setTitle(`Comments of ${name}`);
          } else {
            setTitle(name);
          }
        })
        .catch(() => setTitle(""));
    } else {
      setTitle("");
    }
  }, [location.pathname, currentUser]);

  async function handleLogout() {
    const token = localStorage.getItem("token");
    try {
      await fetch(`${BASE_URL}/api/admin/logout`, {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    onLogout();
    navigate("/login-register");
  }

  async function handleUploadChange(e) {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("uploadedphoto", file);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${BASE_URL}/api/photo/photos/new`, {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
        body: formData,
      });

      e.target.value = "";
      if (response.ok) {
        onPhotoUploaded();
        navigate(`/photos/${currentUser._id}`);
      } else {
        alert("Failed to upload photo");
      }
    } catch (err) {
      alert("Error uploading photo");
    }
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ justifyContent: "space-between" }}>
        <Typography variant="h6" color="inherit">
          Nguyễn Đức Tài
        </Typography>

        {!currentUser ? (
          <Typography variant="h6" color="inherit">
            Please Login
          </Typography>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Typography variant="body1" color="inherit">
              Hi {currentUser.first_name}
            </Typography>
            {title && (
              <Typography variant="h6" color="inherit">
                {title}
              </Typography>
            )}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleUploadChange}
            />
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={() => fileInputRef.current.click()}
            >
              Add Photo
            </Button>
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
