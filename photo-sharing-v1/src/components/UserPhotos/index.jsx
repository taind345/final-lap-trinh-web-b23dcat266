import React, { useEffect, useState } from "react";
import { Divider, Typography } from "@mui/material";
import { Link, useLocation, useParams } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const location = useLocation();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetchModel(`/api/photo/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch((err) => console.error(err));
  }, [userId]);

  useEffect(() => {
    if (location.hash && photos.length > 0) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView();
      }
    }
  }, [location.hash, photos]);

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      {photos.map((photo) => (
        <div key={photo._id} id={photo._id} style={{ marginBottom: "24px" }}>
          <img
            src={require(`../../images/${photo.file_name}`)}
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
          <Divider style={{ marginTop: "12px" }} />
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
