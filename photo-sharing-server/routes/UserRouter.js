const express = require("express");
const User = require("../db/userModel");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

router.post("/", async (request, response) => {
  const {
    login_name,
    password,
    first_name,
    last_name,
    location,
    description,
    occupation,
  } = request.body;

  if (!login_name || !login_name.trim()) {
    return response.status(400).send("Login name is required");
  }
  if (!password || !String(password).trim()) {
    return response.status(400).send("Password is required");
  }
  if (!first_name || !first_name.trim()) {
    return response.status(400).send("First name is required");
  }
  if (!last_name || !last_name.trim()) {
    return response.status(400).send("Last name is required");
  }

  try {
    const existing = await User.findOne({ login_name: login_name.trim() });
    if (existing) {
      return response.status(400).send("Login name already exists");
    }

    const newUser = await User.create({
      login_name: login_name.trim(),
      password: String(password),
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      location: location || "",
      description: description || "",
      occupation: occupation || "",
    });

    response.json({
      _id: newUser._id,
      login_name: newUser.login_name,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
      location: newUser.location,
      description: newUser.description,
      occupation: newUser.occupation,
    });
  } catch (err) {
    response.status(400).send(err.message);
  }
});

router.get("/list", requireAuth, async (request, response) => {
  try {
    const users = await User.find({}, "_id first_name last_name");
    response.json(users);
  } catch (err) {
    response.status(500).send(err.message);
  }
});

router.get("/:id", requireAuth, async (request, response) => {
  const id = request.params.id;
  try {
    const user = await User.findById(
      id,
      "_id first_name last_name location description occupation"
    );
    if (!user) {
      return response.status(400).send("User not found");
    }
    response.json(user);
  } catch (err) {
    response.status(400).send("Invalid user id");
  }
});

module.exports = router;
