const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../Controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/test", authMiddleware, (req, res) => {
  res.json({ msg: "Protected route working", user: req.user });
});

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;