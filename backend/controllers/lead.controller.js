const base = require("../services/airtable.service");
const { scoreLead, isHighPriority } = require("../utils/scoring");
const {
  sendHighPriorityEmail,
} = require("../services/emailNotification.service");
const {
  sendDiscordNotification,
} = require("../services/discordNotification.service");

const createLead = async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  try {
    const record = await base("Leads").create({
      Name: name,
      Email: email || "",
      Phone: phone || "",
      Status: "New",
    });

    // Calculate score correctly
    const leadForScore = {
      Name: name,
      Email: email || "",
      Phone: phone || "",
    };

    const calculatedScore = scoreLead(leadForScore);

    const leadData = {
      Name: name,
      Email: email || "",
      Phone: phone || "",
      score: calculatedScore, // Make sure score is included
    };

    const highPriority = isHighPriority({
      Name: name,
      Email: email,
      Phone: phone,
    });

    if (highPriority) {
      // HIGH PRIORITY: Send Email + Discord
      console.log(
        `🔔 High priority lead: ${name} (Score: ${calculatedScore}/30)`,
      );
      await sendHighPriorityEmail(leadData);
      await sendDiscordNotification(leadData, "HIGH");
    } else {
      
      const hasEmail = email && email.trim() !== "";
      const priority = hasEmail ? "MEDIUM" : "LOW";
      console.log(
        `📝 ${priority} priority lead: ${name} (Score: ${calculatedScore}/30)`,
      );
      await sendDiscordNotification(leadData, priority);
    }

    res.status(201).json({
      success: true,
      lead: record.fields,
      score: calculatedScore, // Return the actual score
      priority: highPriority ? "HIGH" : email ? "MEDIUM" : "LOW",
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: err.message });
  }
};

const getLeads = async (req, res) => {
  const leads = [];
  try {
    await base("Leads")
      .select({})
      .eachPage((records, next) => {
        records.forEach((r) => {
          const calculatedScore = scoreLead(r.fields);
          leads.push({
            ...r.fields,
            score: calculatedScore,
          });
        });
        next();
      });
    res.json(leads);
  } catch (err) {
    console.error("Error fetching leads:", err);
    res.status(500).json({ error: err.message });
  }
};

const getFollowUps = async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueLeads = [];

  try {
    await base("Leads")
      .select({})
      .eachPage((records, next) => {
        records.forEach((r) => {
          if (r.fields.FollowUpDate) {
            const date = new Date(r.fields.FollowUpDate);
            date.setHours(0, 0, 0, 0);
            if (date <= today) {
              dueLeads.push(r.fields);
            }
          }
        });
        next();
      });
    res.json(dueLeads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createLead, getLeads, getFollowUps };
