import React, { useEffect, useState } from "react";
import { Divider, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";

import fetchModel, { BASE_URL } from "../../lib/fetchModelData";

function UserComments() {
  const { userId } = useParams();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchModel(`/api/photo/commentsOfUser/${userId}`)
      .then((data) => setComments(data))
      .catch((err) => console.error(err));
  }, [userId]);

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      <Typography variant="h6" style={{ marginBottom: "12px" }}>
        User Comments
      </Typography>
      {comments.length === 0 ? (
        <Typography variant="body1">No comments yet.</Typography>
      ) : (
        comments.map((c) => (
          <div key={c._id} style={{ marginBottom: "16px" }}>
            <Link
              to={`/photos/${c.photo_user_id}#${c.photo_id}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <img
                src={`${BASE_URL}/images/${c.photo_file_name}`}
                alt={c.photo_file_name}
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <div>
                <Typography variant="body1">{c.comment}</Typography>
                <Typography variant="caption">
                  {new Date(c.date_time).toLocaleString()}
                </Typography>
              </div>
            </Link>
            <Divider style={{ marginTop: "12px" }} />
          </div>
        ))
      )}
    </div>
  );
}

export default UserComments;
