import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// Middleware: JSON parser
app.use(express.json());

// Bonus middleware: log all requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} at ${new Date().toISOString()}`);
  next();
});

// Serve static HTML at /
app.use(express.static("public"));

// GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API");
});

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // error handling
  if (!name || !email) {
    return res.status(400).json({
      error: "Missing name or email",
    });
  }

  res.send(`Hello, ${name}!`);
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
