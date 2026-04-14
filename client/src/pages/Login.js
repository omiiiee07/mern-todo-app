import { useState } from "react";
import API from "../api";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper
} from "@mui/material";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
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
          Welcome Back 👋
        </Typography>

        <form onSubmit={handleSubmit}>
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
            Login
          </Button>
        </form>

        <Typography mt={2} textAlign="center">
          Don't have an account? <a href="/">Register</a>
        </Typography>
      </Paper>
    </Box>
  );
}