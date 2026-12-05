const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../db/userModel");
const { JWT_SECRET } = require("../middleware/auth");

const router = express.Router();

router.post("/login", async (request, response) => {
  const { login_name, password } = request.body;
  if (!login_name || !password) {
    return response.status(400).send("Please enter login name and password");
  }

  try {
    const user = await User.findOne({ login_name });
    if (!user || user.password !== password) {
      return response.status(400).send("Invalid login name or password");
    }

    const token = jwt.sign(
      {
        _id: user._id,
        login_name: user.login_name,
        first_name: user.first_name,
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    response.json({
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      login_name: user.login_name,
      token: token,
    });
  } catch (err) {
    response.status(500).send(err.message);
  }
});

router.post("/logout", (request, response) => {
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return response.status(400).send("User is not logged in");
  }

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, JWT_SECRET);
    response.json({ message: "Logged out" });
  } catch (err) {
    return response.status(400).send("User is not logged in");
  }
});

module.exports = router;
