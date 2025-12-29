const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./bot.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS config (
      guild_id TEXT PRIMARY KEY,
      welcome_channel TEXT,
      auto_role TEXT
    )
  `);
});

module.exports = db;
