require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const db = require('./database');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

/* BOT READY */
client.once('ready', () => {
  console.log(`🚔 Logged in as ${client.user.tag}`);
});

/* MEMBER JOIN EVENT */
client.on('guildMemberAdd', (member) => {
  db.get(
    `SELECT * FROM config WHERE guild_id = ?`,
    [member.guild.id],
    async (err, row) => {
      if (err) {
        console.error(err);
        return;
      }

      if (!row) return;

      /* SEND WELCOME EMBED */
      const channel = member.guild.channels.cache.get(row.welcome_channel);
      if (channel) {
        const embed = new EmbedBuilder()
          .setColor('#1c1c1c')
          .setTitle('🚔 NEW ARRIVAL IN THE CITY')
          .setDescription(
            `Citizen: **${member.user.username}**\n\n` +
            `📜 Read the rules\n` +
            `🎭 Set your RP name\n` +
            `🚨 Stay in character`
          )
          .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
          .setFooter({ text: 'Los Santos Roleplay' })
          .setTimestamp();

        channel.send({ embeds: [embed] });
      }

      /* AUTO ROLE */
      if (row.auto_role) {
        const role = member.guild.roles.cache.get(row.auto_role);
        if (role) {
          await member.roles.add(role);
        }
      }
    }
  );
});

/* LOGIN BOT */
client.login(process.env.TOKEN);

/* START DASHBOARD */
require('./dashboard')();
