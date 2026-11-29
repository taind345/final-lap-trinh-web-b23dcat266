import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function TopBar() {
  const location = useLocation();
  const [title, setTitle] = useState("User List");

  useEffect(() => {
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
        .catch(() => setTitle("Photo Sharing"));
    } else {
      setTitle("User List");
    }
  }, [location.pathname]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ justifyContent: "space-between" }}>
        <Typography variant="h6" color="inherit">
          Nguyễn Đức Tài
        </Typography>
        <Typography variant="h6" color="inherit">
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
