import { useState, useEffect } from "react";
import API from "../api";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Checkbox
} from "@mui/material";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null); 

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

 
  const handleSubmit = async () => {
    if (!title) return;

    if (editId) {
      
      await API.put(`/tasks/${editId}`, { title });
      setEditId(null);
    } else {
      
      await API.post("/tasks", { title });
    }

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed
    });
    fetchTasks();
  };

  const startEdit = (task) => {
    setTitle(task.title);   
    setEditId(task._id);    
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f0f2f5", p: 3 }}>
      <Box maxWidth={500} mx="auto">

        <Typography variant="h4" fontWeight="bold" mb={3}>
          My Tasks 
        </Typography>

     
        <Paper sx={{ p: 2, mb: 3, display: "flex", gap: 1 }}>
          <TextField
            fullWidth
            label="New Task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            InputProps={{
              sx: { height: 55, fontSize: "16px" }
            }}
          />

          <Button variant="contained" onClick={handleSubmit}>
            {editId ? "Update" : "Add"} {/* 🔥 dynamic */}
          </Button>
        </Paper>

        {/* Task List */}
        {tasks.map((task) => (
          <Paper
            key={task._id}
            sx={{
              p: 2,
              mb: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: 2
            }}
          >
            <Box display="flex" alignItems="center">
              <Checkbox
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />

              <Typography
                sx={{
                  textDecoration: task.completed ? "line-through" : "none"
                }}
              >
                {task.title}
              </Typography>
            </Box>

            <Box>
              <Button size="small" onClick={() => startEdit(task)}>
                Edit
              </Button>

              <Button
                size="small"
                color="error"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}