const express = require('express');
const bodyParser = require('body-parser');
const db = require('./database');

module.exports = () => {
  const app = express();

  app.use(bodyParser.urlencoded({ extended: true }));

  // DASHBOARD HOME
  app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>FiveM RP Bot Panel</title>
  <style>
    body {
      background: #0f0f0f;
      color: #ffffff;
      font-family: Arial, sans-serif;
      padding: 40px;
    }
    h2 {
      color: #ff3c3c;
      letter-spacing: 1px;
    }
    input, button {
      width: 320px;
      padding: 10px;
      margin: 8px 0;
      background: #1c1c1c;
      border: 1px solid #333;
      color: #fff;
    }
    button {
      background: #ff3c3c;
      font-weight: bold;
      cursor: pointer;
    }
    button:hover {
      background: #ff1f1f;
    }
  </style>
</head>
<body>
  <h2>🎮 FiveM RP Bot Control Panel</h2>

  <form method="POST" action="/save">
    <input name="guild_id" placeholder="Discord Server ID" required />
    <br />
    <input name="welcome_channel" placeholder="Welcome Channel ID" required />
    <br />
    <input name="auto_role" placeholder="Auto Role ID (optional)" />
    <br />
    <button type="submit">SAVE SETTINGS</button>
  </form>
</body>
</html>
    `);
  });

  // SAVE SETTINGS
  app.post('/save', (req, res) => {
    const { guild_id, welcome_channel, auto_role } = req.body;

    db.run(
      `
      INSERT INTO config (guild_id, welcome_channel, auto_role)
      VALUES (?, ?, ?)
      ON CONFLICT(guild_id)
      DO UPDATE SET
        welcome_channel = excluded.welcome_channel,
        auto_role = excluded.auto_role
      `,
      [guild_id, welcome_channel, auto_role],
      (err) => {
        if (err) {
          console.error(err);
          return res.send('❌ Database error');
        }
        res.send('✅ Settings saved successfully. You can close this page.');
      }
    );
  });

  // START WEB SERVER
  app.listen(3000, () => {
    console.log('🌐 Dashboard running at http://localhost:3000');
  });
};
