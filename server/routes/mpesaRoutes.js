const express = require("express");
const {
  initiateStkPush,
  mpesaCallback,
} = require("../controllers/mpesaController.js");

const router = express.Router();

// @desc    Initiate M-Pesa STK Push
// M-Pesa STK Push endpoint
// @route   POST /api/mpesa/pay
// @access  Public (should be protected)
router.post("/pay", initiateStkPush);

// @desc    M-Pesa callback URL
// M-Pesa callback endpoint
// @route   POST /api/mpesa/callback
// @access  Public (from Safaricom)
router.post("/callback", mpesaCallback);

module.exports = router;