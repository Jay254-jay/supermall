// controllers/mpesaController.js

// @desc    Initiate STK Push
const initiateStkPush = async (req, res) => {
  try {
    console.log("STK Push request body:", req.body);

    // Example response (replace with Safaricom Daraja logic)
    res.json({ success: true, message: "STK Push initiated" });
  } catch (error) {
    console.error("STK Push error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Handle M-Pesa Callback
const mpesaCallback = async (req, res) => {
  try {
    console.log("Callback received:", req.body);

    // Respond to Safaricom
    res.json({ success: true, message: "Callback received" });
  } catch (error) {
    console.error("Callback error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Export both functions
module.exports = {
  initiateStkPush,
  mpesaCallback,
};