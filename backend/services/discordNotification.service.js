const axios = require("axios");

const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

const sendDiscordNotification = async (leadData, priority) => {
  if (!DISCORD_WEBHOOK_URL) return;

  let color, title, message;

  const scoreValue = leadData.score || 0;

  if (priority === "HIGH") {
    color = 0xff0000; 
    title = "⭐ HIGH PRIORITY LEAD!";
    message = `**${leadData.Name}** has submitted complete information!`;
  } else if (priority === "MEDIUM") {
    color = 0xffff00; 
    title = "📝 Medium Priority Lead";
    message = `**${leadData.Name}** is missing phone number.`;
  } else {
    color = 0x00ff00; 
    title = "📝 Low Priority Lead";
    message = `**${leadData.Name}** is missing contact information.`;
  }

  const embed = {
    title: title,
    color: color,
    description: message,
    fields: [
      { name: "👤 Name", value: leadData.Name || "N/A", inline: true },
      {
        name: "✉️ Email",
        value: leadData.Email || "Not provided",
        inline: true,
      },
      {
        name: "📱 Phone",
        value: leadData.Phone || "Not provided",
        inline: true,
      },
      { name: "📊 Score", value: `${scoreValue}/30`, inline: true }, // Fixed: using scoreValue
    ],
    timestamp: new Date().toISOString(),
  };

  try {
    await axios.post(DISCORD_WEBHOOK_URL, {
      username: "Lead Bot",
      embeds: [embed],
    });
    console.log(
      `✅ Discord notification sent (${priority} priority) with score ${scoreValue}/30`,
    );
  } catch (error) {
    console.error("Discord error:", error.message);
  }
};

module.exports = { sendDiscordNotification };
