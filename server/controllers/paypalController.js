// controllers/paypalController.js

// Create a new PayPal order
exports.createPayPalOrder = async (req, res) => {
  try {
    // Example logic (replace with PayPal SDK)
    console.log("Creating PayPal order...");
    res.json({ success: true, message: "PayPal order created" });
  } catch (err) {
    console.error("Error creating PayPal order:", err); // Log the error
    res.status(500).json({ error: err.message });
  }
};

// Capture a PayPal order
exports.capturePayPalOrder = async (req, res) => {
  try {
    console.log("Capturing PayPal order...");
    res.json({ success: true, message: "PayPal order captured" });
  } catch (err) {
    console.error("Error capturing PayPal order:", err); // Log the error
    res.status(500).json({ error: err.message });
  }
};