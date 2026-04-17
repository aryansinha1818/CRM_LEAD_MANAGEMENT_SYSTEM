const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email configuration error:", error.message);
    console.error("   Please check your EMAIL_APP_PASSWORD in .env file");
  } else {
    console.log("✅ Email service is ready to send notifications");
  }
});

const sendHighPriorityEmail = async (leadData) => {
  try {
    console.log(`📧 Attempting to send email for: ${leadData.Name}`);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          .container { max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px; }
          .header { background: #dc3545; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; margin: -20px -20px 20px -20px; }
          .details { padding: 20px; }
          .field { margin: 10px 0; padding: 10px; background: #f8f9fa; border-radius: 5px; }
          .label { font-weight: bold; color: #dc3545; display: inline-block; width: 80px; }
          .value { display: inline-block; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🚨 HIGH PRIORITY LEAD!</h2>
          </div>
          <div class="details">
            <div class="field">
              <span class="label">Name:</span>
              <span class="value">${leadData.Name}</span>
            </div>
            <div class="field">
              <span class="label">Email:</span>
              <span class="value">${leadData.Email}</span>
            </div>
            <div class="field">
              <span class="label">Phone:</span>
              <span class="value">${leadData.Phone}</span>
            </div>
            <div class="field">
              <span class="label">Score:</span>
              <span class="value">${leadData.score}/30</span>
            </div>
            <div class="field">
              <span class="label">Time:</span>
              <span class="value">${new Date().toLocaleString()}</span>
            </div>
          </div>
          <p style="text-align: center; color: #dc3545; font-weight: bold; padding: 10px; background: #ffe6e6; border-radius: 5px;">
            ⭐ This lead has provided complete information! ⭐
          </p>
        </div>
      </body>
      </html>
    `;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.OWNER_EMAIL,
      subject: `🚨 HIGH PRIORITY LEAD: ${leadData.Name} (Score: ${leadData.score}/30)`,
      html: emailHtml,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully to ${process.env.OWNER_EMAIL}`);
    console.log(`   Message ID: ${info.messageId}`);
    return { sent: true };
  } catch (error) {
    console.error("❌ Failed to send email:", error.message);
    if (error.message.includes("Invalid login")) {
      console.error("   → Your Gmail app password is incorrect!");
      console.error(
        "   → Generate a new one at: https://myaccount.google.com/apppasswords",
      );
    }
    return { sent: false, error: error.message };
  }
};

module.exports = { sendHighPriorityEmail };
