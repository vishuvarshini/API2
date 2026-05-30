const express = require("express");
const { Client } = require("pg");

const app = express();

app.get("/search", async (req, res) => {
  const client = new Client({
    user: "postgres",
    password: "YOUR_REAL_PASSWORD",
    database: "phu183",
    host: "localhost",
    port: 5432,
  });

  try {
    await client.connect();

    const result = await client.query("SELECT COUNT(*) FROM users");

    await client.end();

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});