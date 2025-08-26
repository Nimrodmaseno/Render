const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // serve frontend files

// Fake user data (you can replace with DB later)
const USER = {
  username: "admin",
  password: "1234"
};

// Handle login POST
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    res.send(`<h2>Welcome, ${username}!</h2>`);
  } else {
    res.send("<h2>Invalid credentials. <a href='/'>Try again</a></h2>");
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

