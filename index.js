const express = require("express");
const db = require("./db");

const userRoutes = require("./routes/userRoutes");
const recordRoutes = require("./routes/recordRoutes");
const summaryRoutes = require("./routes/summaryRoutes");

const { generateToken } = require("./auth");

const swaggerUi = require("swagger-ui-express");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

// 🔥 VERY IMPORTANT (fixes your error)
app.use(express.json());

/* ---------------- LOGIN ---------------- */

app.post("/login", (req, res) => {
  const { email } = req.body;

  db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = generateToken(user);

    res.json({ token });
  });
});

/* ---------------- ROUTES ---------------- */

app.use("/users", userRoutes);
app.use("/records", recordRoutes);
app.use("/summary", summaryRoutes);

/* ---------------- SWAGGER ---------------- */

const swaggerDoc = {
  openapi: "3.0.0",
  info: {
    title: "Finance Backend API",
    version: "1.0.0",
    description: "Finance system with JWT and RBAC"
  }
};

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

/* ---------------- START SERVER ---------------- */

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});