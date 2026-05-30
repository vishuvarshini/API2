const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
  connectionString: "postgresql://neondb_owner:npg_4mPnru3ejclY@ep-divine-feather-aqg2zw9y-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  ssl: {
    rejectUnauthorized: false,
  },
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