const transporter = require("../config/emailConfig");

exports.sendLead = async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    mobile,
    propertyType,
    condition,
    bedrooms,
    bathrooms,
    parking,
    selectedFeatures,
    other,
    address,
    relationToProperty,
    sellingTime,
  } = req.body;

  if (!firstName || !lastName || !email) {
    return res
      .status(400)
      .json({ success: false, error: "Missing required fields" });
  }

  const ownerMailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Send to website owner
    subject: `New Property Lead from "LOVE YOUR POSTCODE"`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #2C3E50; text-align: center;">New Property Lead</h2>
        <p style="text-align: center; font-size: 16px; color: #555;">A new lead has been submitted with the following details:</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold;">First Name:</td><td style="padding: 8px;">${firstName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Last Name:</td><td style="padding: 8px;">${lastName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${email}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Mobile:</td><td style="padding: 8px;">${
            mobile || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Property Type:</td><td style="padding: 8px;">${
            propertyType || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Condition:</td><td style="padding: 8px;">${
            condition || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Bedrooms:</td><td style="padding: 8px;">${
            bedrooms || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Bathrooms:</td><td style="padding: 8px;">${
            bathrooms || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Parking:</td><td style="padding: 8px;">${
            parking || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Selected Features:</td><td style="padding: 8px;">${
            selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "None"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Other Notes:</td><td style="padding: 8px;">${
            other || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Address:</td><td style="padding: 8px;">${
            address || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Relation to Property:</td><td style="padding: 8px;">${
            relationToProperty || "N/A"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Selling Time:</td><td style="padding: 8px;">${
            sellingTime || "Now!"
          }</td></tr>
        </table>

        <p style="text-align: center; font-size: 14px; color: #777; margin-top: 20px;">This email was generated automatically. Please do not reply.</p>
      </div>
    `,
  };

  const customerMailOptions = {
    from: process.env.EMAIL_USER,
    to: email, // Send confirmation to customer
    subject: "Thank you for your enquiry - Love Your Postcode",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #2C3E50; text-align: center;">Thank You for Your Enquiry!</h2>
        <p style="font-size: 16px; color: #555; text-align: center;">Hi ${firstName},</p>
        <p style="text-align: center; font-size: 16px; color: #555;">We have received your enquiry and our team will be in touch with you shortly.</p>
        <p style="text-align: center; font-size: 14px; color: #777; margin-top: 20px;">If you have any urgent queries, feel free to contact us directly.</p>
        <p style="text-align: center; font-size: 14px; color: #777;">Best Regards, <br><strong>Love Your Postcode Team</strong></p>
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

exports.sendContactForm = async (req, res) => {
  const { name, email, phone, findUs, message } = req.body;

  // ✅ Validate required fields
  if (!name || !email || !phone || !message) {
    return res
      .status(400)
      .json({ success: false, error: "Missing required fields" });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Send to yourself
    subject: `New Contact Form Submission`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #2C3E50; text-align: center;">New Contact Form Submission</h2>
        <p style="text-align: center; font-size: 16px; color: #555;">A new contact form has been submitted with the following details:</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px; font-weight: bold;">Full Name:</td><td style="padding: 8px;">${name}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${email}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${phone}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">How did you find us?:</td><td style="padding: 8px;">${
            findUs || "Not Specified"
          }</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Message:</td><td style="padding: 8px;">${message}</td></tr>
        </table>

        <p style="text-align: center; font-size: 14px; color: #777; margin-top: 20px;">This email was generated automatically. Please do not reply.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res
      .status(200)
      .json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
