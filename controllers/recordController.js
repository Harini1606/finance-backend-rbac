const db = require("../db");

exports.createRecord = (req, res) => {
  const { amount, type, category, date, description } = req.body;

  db.run(
    `INSERT INTO records (amount, type, category, date, description)
     VALUES (?, ?, ?, ?, ?)`,
    [amount, type, category, date, description],
    function (err) {
      res.json({ message: "Record created", id: this.lastID });
    }
  );
};

exports.getRecords = (req, res) => {
  db.all(`SELECT * FROM records`, [], (err, rows) => {
    res.json(rows);
  });
};