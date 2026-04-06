const db = require("../db");

// Create user
exports.createUser = (req, res) => {
  const { name, email, role } = req.body;

  db.run(
    `INSERT INTO users (name, email, role, status) VALUES (?, ?, ?, ?)`,
    [name, email, role, "active"],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "User created", id: this.lastID });
    }
  );
};

// Get users
exports.getUsers = (req, res) => {
  db.all(`SELECT * FROM users`, [], (err, rows) => {
    res.json(rows);
  });
};