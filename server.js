require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
      }
    : {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT || 5432),
        database: process.env.PGDATABASE || "portfolio_db",
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD || "",
      }
);

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname)));

// 1. Lấy dữ liệu portfolio
app.get("/api/portfolio", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT content FROM portfolio_data WHERE id = 1"
    );
    if (result.rows.length === 0) {
      return res.json(null);
    }
    res.json(result.rows[0].content);
  } catch (err) {
    console.error("GET /api/portfolio error:", err.message);
    res.status(500).json({ error: "Không đọc được dữ liệu từ PostgreSQL" });
  }
});

// 2. Cập nhật dữ liệu portfolio
app.put("/api/portfolio", async (req, res) => {
  const pass = req.headers["x-admin-password"];
  if (pass !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Sai mật khẩu Admin" });
  }

  const content = req.body;
  if (!content || typeof content !== "object") {
    return res.status(400).json({ error: "Dữ liệu không hợp lệ" });
  }

  try {
    await pool.query(
      `INSERT INTO portfolio_data (id, content, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id)
       DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`,
      [JSON.stringify(content)]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("PUT /api/portfolio error:", err.message);
    res.status(500).json({ error: "Không lưu được dữ liệu vào PostgreSQL" });
  }
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});