import express from "express";

const app = express();
const PORT = process.env.PORT || 9090;

app.get("/", (req, res) => {
  return res.json({ message: "Hello from the server of first-app" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
