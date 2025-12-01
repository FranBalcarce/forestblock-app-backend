const express = require("express");
const router = express.Router();
const {
  createRetirement,
  getRetirementsList,
  getRetirementDetail,
  getRetirementByPaymentId,
} = require("./retirementsController");

router.post("/registerRetirement", createRetirement);
router.get("/byPaymentId/:paymentId", getRetirementByPaymentId);
router.get("/:id/:walletAddress", getRetirementDetail);
router.get("/", getRetirementsList);

module.exports = router;
