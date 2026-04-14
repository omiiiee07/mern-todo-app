const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../Controllers/taskController");

// Protected routes
router.post("/", authMiddleware, addTask);
router.get("/", authMiddleware, getTasks);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;