import { useState } from "react";
import API from "../api";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper
} from "@mui/material";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Paper
        elevation={10}
        sx={{
          padding: 4,
          width: 350,
          borderRadius: 3,
          backdropFilter: "blur(10px)"
        }}
      >
        <Typography variant="h5" textAlign="center" fontWeight="bold" mb={2}>
          Create Account 🚀
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            margin="normal"
            variant="outlined"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Email"
            margin="normal"
            variant="outlined"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            variant="outlined"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 2,
              py: 1.2,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #667eea, #764ba2)"
            }}
            type="submit"
          >
            Register
          </Button>
        </form>

        <Typography mt={2} textAlign="center">
          Already have an account? <a href="/login">Login</a>
        </Typography>
      </Paper>
    </Box>
  );
}