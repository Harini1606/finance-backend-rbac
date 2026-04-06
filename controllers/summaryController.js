const db = require("../db");

exports.getSummary = (req, res) => {
  db.all(`SELECT * FROM records`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    let income = 0;
    let expense = 0;

    rows.forEach(r => {
      if (r.type === "income") income += r.amount;
      else if (r.type === "expense") expense += r.amount;
    });

    res.json({
      total_income: income,
      total_expense: expense,
      net_balance: income - expense
    });
  });
};