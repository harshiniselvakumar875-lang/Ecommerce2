
import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button
} from "@mui/material";
import axios from "axios";

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    console.log("Login Page Loaded");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/login",
        {
          email,
          password
        }
      );

      setMessage(res.data.message);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Server connection failed"
      );
    }
  };

  return (
    <Box sx={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      bgcolor: "#f2f2f2"
    }}>

      <Paper elevation={3} sx={{ p: 4, width: 320 }}>

        <Typography variant="h5" align="center" mb={3}>
          Login
        </Typography>

        <form onSubmit={handleLogin}>

          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{ mt: 3 }}
          >
            Login
          </Button>
<br/><br/>
          <Typography align="center" mt={2}>
            {message}
          </Typography>

        </form>

      </Paper>
    </Box>
  );
}

export default LoginPage;
