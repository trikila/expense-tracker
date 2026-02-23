import { useState } from "react";
import { Alert, Box, Button, Link, Paper, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box className="auth-wrap">
      <Paper className="auth-card" elevation={6}>
        <Typography variant="h4" fontWeight={700} mb={2}>
          Sign In
        </Typography>
        <form onSubmit={submit}>
          <Stack spacing={2}>
            {error ? <Alert severity="error">{error}</Alert> : null}
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" variant="contained" size="large">
              Login
            </Button>
          </Stack>
        </form>
        <Typography mt={2}>
          New user?{" "}
          <Link component={RouterLink} to="/register">
            Create account
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
