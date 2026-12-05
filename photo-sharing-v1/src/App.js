import "./App.css";

import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import UserComments from "./components/UserComments";
import LoginRegister from "./components/LoginRegister";

function getStoredUser() {
  try {
    const token = localStorage.getItem("token");
    const saved = localStorage.getItem("user");
    if (token && saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    return null;
  }
  return null;
}

const App = () => {
  const [currentUser, setCurrentUser] = useState(getStoredUser);
  const [refreshKey, setRefreshKey] = useState(0);

  function triggerRefresh() {
    setRefreshKey((prev) => prev + 1);
  }

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar
              currentUser={currentUser}
              onLogout={() => setCurrentUser(null)}
              onPhotoUploaded={triggerRefresh}
            />
          </Grid>
          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList currentUser={currentUser} refreshKey={refreshKey} />
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                {!currentUser ? (
                  <>
                    <Route
                      path="/login-register"
                      element={<LoginRegister onLogin={(user) => setCurrentUser(user)} />}
                    />
                    <Route path="*" element={<Navigate to="/login-register" replace />} />
                  </>
                ) : (
                  <>
                    <Route path="/users/:userId" element={<UserDetail />} />
                    <Route
                      path="/photos/:userId"
                      element={
                        <UserPhotos
                          refreshKey={refreshKey}
                          onDataChange={triggerRefresh}
                        />
                      }
                    />
                    <Route path="/comments/:userId" element={<UserComments />} />
                    <Route
                      path="/users"
                      element={<UserList currentUser={currentUser} refreshKey={refreshKey} />}
                    />
                    <Route
                      path="/login-register"
                      element={<Navigate to={`/users/${currentUser._id}`} replace />}
                    />
                    <Route
                      path="/"
                      element={<Navigate to={`/users/${currentUser._id}`} replace />}
                    />
                  </>
                )}
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;
