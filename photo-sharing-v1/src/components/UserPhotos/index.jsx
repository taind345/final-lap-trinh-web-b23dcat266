import React, { useEffect, useState } from "react";
import { Button, Divider, TextField, Typography } from "@mui/material";
import { Link, useLocation, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel, { BASE_URL } from "../../lib/fetchModelData";

function UserPhotos({ refreshKey, onDataChange }) {
  const { userId } = useParams();
  const location = useLocation();
  const [photos, setPhotos] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});
  const [commentErrors, setCommentErrors] = useState({});

  function loadPhotos() {
    fetchModel(`/api/photo/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    loadPhotos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, refreshKey]);

  useEffect(() => {
    if (location.hash && photos.length > 0) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView();
      }
    }
  }, [location.hash, photos]);

  async function handleAddComment(photoId) {
    const text = commentInputs[photoId] || "";
    setCommentErrors({ ...commentErrors, [photoId]: "" });

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${BASE_URL}/api/photo/commentsOfPhoto/${photoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ comment: text }),
      });

      if (!response.ok) {
        const msg = await response.text();
        setCommentErrors({ ...commentErrors, [photoId]: msg || "Failed to add comment" });
        return;
      }

      setCommentInputs({ ...commentInputs, [photoId]: "" });
      loadPhotos();
      onDataChange();
    } catch (err) {
      setCommentErrors({ ...commentErrors, [photoId]: "Error sending comment" });
    }
  }

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      {photos.map((photo) => (
        <div key={photo._id} id={photo._id} style={{ marginBottom: "24px" }}>
          <img
            src={`${BASE_URL}/images/${photo.file_name}`}
            alt={photo.file_name}
            style={{ maxWidth: "400px", display: "block" }}
          />
          <Typography variant="caption" display="block">
            Posted at: {new Date(photo.date_time).toLocaleString()}
          </Typography>

          <Typography variant="subtitle2" style={{ marginTop: "8px" }}>
            Comments:
          </Typography>
          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((c) => (
              <div key={c._id} style={{ marginLeft: "12px", marginTop: "6px" }}>
                <Typography variant="body2">
                  {c.user ? (
                    <Link to={`/users/${c.user._id}`}>
                      {c.user.first_name} {c.user.last_name}
                    </Link>
                  ) : (
                    "Unknown"
                  )}{" "}
                  ({new Date(c.date_time).toLocaleString()}): {c.comment}
                </Typography>
              </div>
            ))
          ) : (
            <Typography variant="body2" style={{ marginLeft: "12px" }}>
              No comments yet.
            </Typography>
          )}

          <div style={{ display: "flex", gap: "8px", marginTop: "10px", alignItems: "center" }}>
            <TextField
              size="small"
              placeholder="Write a comment..."
              value={commentInputs[photo._id] || ""}
              onChange={(e) =>
                setCommentInputs({ ...commentInputs, [photo._id]: e.target.value })
              }
            />
            <Button
              variant="contained"
              size="small"
              onClick={() => handleAddComment(photo._id)}
            >
              Add Comment
            </Button>
          </div>
          {commentErrors[photo._id] && (
            <Typography color="error" variant="body2" style={{ marginTop: "4px" }}>
              {commentErrors[photo._id]}
            </Typography>
          )}

          <Divider style={{ marginTop: "12px" }} />
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
