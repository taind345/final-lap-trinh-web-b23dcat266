import React, { useEffect, useState } from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserList({ currentUser, refreshKey }) {
  const [users, setUsers] = useState([]);
  const [counts, setCounts] = useState({});

  useEffect(() => {
    if (!currentUser) {
      setUsers([]);
      setCounts({});
      return;
    }

    fetchModel("/api/user/list")
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));

    fetchModel("/api/photo/userCounts")
      .then((data) => setCounts(data))
      .catch((err) => console.error(err));
  }, [currentUser, refreshKey]);

  if (!currentUser) {
    return <Typography variant="body1">Please login to view users.</Typography>;
  }

  return (
    <div>
      <Typography variant="h6">Users</Typography>
      <List component="nav">
        {users.map((item) => {
          const userCount = counts[item._id] || { photoCount: 0, commentCount: 0 };
          return (
            <ListItem key={item._id} divider disablePadding>
              <ListItemButton component={Link} to={`/users/${item._id}`}>
                <ListItemText primary={`${item.first_name} ${item.last_name}`} />
              </ListItemButton>
              <span
                style={{
                  backgroundColor: "green",
                  color: "white",
                  borderRadius: "12px",
                  padding: "2px 8px",
                  fontSize: "12px",
                  marginRight: "6px",
                }}
              >
                {userCount.photoCount}
              </span>
              <Link
                to={`/comments/${item._id}`}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  borderRadius: "12px",
                  padding: "2px 8px",
                  fontSize: "12px",
                  marginRight: "8px",
                  textDecoration: "none",
                }}
              >
                {userCount.commentCount}
              </Link>
            </ListItem>
          );
        })}
      </List>
    </div>
  );
}

export default UserList;
