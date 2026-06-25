
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./db.sqlite");

function initDB() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price INTEGER,
      category TEXT,
      image TEXT
    )`);

    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (row.count === 0) {
        const stmt = db.prepare("INSERT INTO products (name, price, category, image) VALUES (?, ?, ?, ?)");

        for (let i = 1; i <= 60; i++) {
          stmt.run(
            "Product " + i,
            Math.floor(Math.random() * 100) + 10,
            i % 2 === 0 ? "Shoes" : "Accessories",
            "https://source.unsplash.com/300x300/?product"
          );
        }

        stmt.finalize();
        console.log("DB seeded with 60 products");
      }
    });
  });
}

module.exports = { db, initDB };
