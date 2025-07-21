const express = require("express");
const { sendLead, sendContactForm } = require("../controllers/leadController");

const router = express.Router();

router.post("/send-lead", sendLead);
router.post("/contact", sendContactForm);

module.exports = router;
