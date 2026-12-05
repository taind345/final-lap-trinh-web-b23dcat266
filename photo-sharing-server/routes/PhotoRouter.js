const express = require("express");
const multer = require("multer");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "images");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.get("/userCounts", requireAuth, async (request, response) => {
  try {
    const photos = await Photo.find({});
    const counts = {};

    for (const photo of photos) {
      const uid = String(photo.user_id);
      if (!counts[uid]) {
        counts[uid] = { photoCount: 0, commentCount: 0 };
      }
      counts[uid].photoCount += 1;

      for (const c of photo.comments) {
        const cid = String(c.user_id);
        if (!counts[cid]) {
          counts[cid] = { photoCount: 0, commentCount: 0 };
        }
        counts[cid].commentCount += 1;
      }
    }

    response.json(counts);
  } catch (err) {
    response.status(500).send(err.message);
  }
});

router.get("/commentsOfUser/:id", requireAuth, async (request, response) => {
  const id = request.params.id;
  try {
    const user = await User.findById(id);
    if (!user) {
      return response.status(400).send("User not found");
    }

    const photos = await Photo.find({});
    const userComments = [];

    for (const photo of photos) {
      for (const c of photo.comments) {
        if (String(c.user_id) === id) {
          userComments.push({
            _id: c._id,
            comment: c.comment,
            date_time: c.date_time,
            photo_id: photo._id,
            photo_file_name: photo.file_name,
            photo_user_id: photo.user_id,
          });
        }
      }
    }

    response.json(userComments);
  } catch (err) {
    response.status(400).send("Invalid user id");
  }
});

router.get("/photosOfUser/:id", requireAuth, async (request, response) => {
  const id = request.params.id;
  try {
    const user = await User.findById(id);
    if (!user) {
      return response.status(400).send("User not found");
    }

    const photos = await Photo.find({ user_id: id });
    const result = [];

    for (const photo of photos) {
      const comments = [];
      for (const c of photo.comments) {
        const commentUser = await User.findById(
          c.user_id,
          "_id first_name last_name"
        );
        comments.push({
          _id: c._id,
          comment: c.comment,
          date_time: c.date_time,
          user: commentUser,
        });
      }

      result.push({
        _id: photo._id,
        user_id: photo.user_id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        comments: comments,
      });
    }

    response.json(result);
  } catch (err) {
    response.status(400).send("Invalid user id");
  }
});

router.post("/commentsOfPhoto/:photo_id", requireAuth, async (request, response) => {
  const { comment } = request.body;
  if (!comment || !comment.trim()) {
    return response.status(400).send("Comment cannot be empty");
  }

  try {
    const photo = await Photo.findById(request.params.photo_id);
    if (!photo) {
      return response.status(400).send("Photo not found");
    }

    photo.comments.push({
      comment: comment.trim(),
      date_time: new Date(),
      user_id: request.user._id,
    });

    await photo.save();
    response.json(photo);
  } catch (err) {
    response.status(400).send("Invalid photo id");
  }
});

router.post(
  "/photos/new",
  requireAuth,
  upload.single("uploadedphoto"),
  async (request, response) => {
    if (!request.file) {
      return response.status(400).send("No file uploaded");
    }

    try {
      const newPhoto = await Photo.create({
        file_name: request.file.filename,
        date_time: new Date(),
        user_id: request.user._id,
        comments: [],
      });

      response.json(newPhoto);
    } catch (err) {
      response.status(500).send(err.message);
    }
  }
);

module.exports = router;
