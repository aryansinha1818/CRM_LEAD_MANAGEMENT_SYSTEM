const express = require("express");
const router = express.Router();

const {
  getLeads,
  createLead,
  getFollowUps,
} = require("../controllers/lead.controller");

router.post("/lead", createLead);
router.get("/leads", getLeads);
router.get("/followups", getFollowUps);

module.exports = router;
