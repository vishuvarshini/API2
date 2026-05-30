const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
  user: "postgres",
  password: "Vishu@123",
  database: "phu183",
  host: "localhost",
  port: 5432,
});

client.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.error("DB Error:", err));

app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    const result = await client.query(
      `SELECT * FROM users
       WHERE name ILIKE $1
          OR mobile ILIKE $1
          OR fname ILIKE $1
          OR address ILIKE $1
          OR circle ILIKE $1
          OR id ILIKE $1
       LIMIT 100`,
      [`%${query}%`]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Running on port 3000");
});