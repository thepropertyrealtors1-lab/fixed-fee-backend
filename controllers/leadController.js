const transporter = require("../config/emailConfig");

exports.sendLead = async (req, res) => {
  const { firstName, lastName, email, phone, address, occupancy, weeklyRent } =
    req.body;

  if (!firstName || !lastName || !email || !phone || !address) {
    return res
      .status(400)
      .json({ success: false, error: "Missing required fields" });
  }

  const ownerMailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Admin email
    subject: `New Contact Enquiry from Fixed Fee`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #2C3E50; text-align: center;">New Enquiry Received</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold;">First Name:</td><td style="padding: 8px;">${firstName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Last Name:</td><td style="padding: 8px;">${lastName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${email}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${phone}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Address:</td><td style="padding: 8px;">${address}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Occupancy:</td><td style="padding: 8px;">${
            occupancy || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Weekly Rent:</td><td style="padding: 8px;">${
            weeklyRent || "N/A"
          }</td></tr>
        </table>
        <p style="text-align: center; font-size: 14px; color: #777; margin-top: 20px;">This email was generated automatically. Please do not reply.</p>
      </div>
    `,
  };

  const customerMailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Thank you for contacting Fixed Fee",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #2C3E50; text-align: center;">Hi ${firstName},</h2>
        <p style="text-align: center; font-size: 16px; color: #555;">Thank you for reaching out to Fixed Fee. We've received your enquiry and will contact you shortly.</p>
        <p style="text-align: center; font-size: 14px; color: #777; margin-top: 20px;">Best Regards,<br><strong>Fixed Fee Team</strong></p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(ownerMailOptions);
    await transporter.sendMail(customerMailOptions);
    res
      .status(200)
      .json({ success: true, message: "Request submitted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
