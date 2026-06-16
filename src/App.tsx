import { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username || !password) {
      setError("Username and password are required.");
      return;
    }
    setError("");
    console.log("Login attempt:", username, password);
    // Later: connect to SQLite or API
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "#16171D", // dark background
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          width: 300,
          bgcolor: "#ffffff", // white login box
        }}
      >
        <Typography variant="h5" gutterBottom align="center">
          HLO Login
        </Typography>
        <TextField
          label="Username"
          variant="outlined"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={!!error && !username}
          helperText={!!error && !username ? "Username is required" : ""}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!error && !password}
          helperText={!!error && !password ? "Password is required" : ""}
        />
        {error && (
          <Typography color="error" variant="body2" align="center">
            {error}
          </Typography>
        )}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ marginTop: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}

export default App;
