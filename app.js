import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.json({ message: "Hello from the server-v2, cicd has been implemented!" });
});

// Health check
app.get("/health", (req, res) => {
  return res.json({ status: "ok", uptime: process.uptime() });
});

// Greet by name
app.get("/greet/:name", (req, res) => {
  return res.json({ message: `Hello, ${req.params.name}` });
});

export default app;
