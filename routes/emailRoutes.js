const express = require("express");
const { sendLead } = require("../controllers/leadController");

const router = express.Router();

router.post("/send-lead", sendLead);

module.exports = router;
