const express = require("express");
const router = express.Router();
const { createPreorder } = require("./preorderController");

router.post("/", createPreorder);

module.exports = router;
