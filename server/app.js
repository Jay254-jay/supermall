// app.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const cartRoutes = require("./routes/cartRoutes");
const userTokenRoute = require("./routes/userTokenRoute");
const userRoutes = require("./routes/userRoutes");
const mpesaRoutes = require("./routes/mpesaRoutes");
const paypalRoutes = require("./routes/paypalRoutes");
const categoryRoutes = require("./routes/CategoryRoutes");

dotenv.config();

const app = express();

app.use('/uploads', express.static('uploads'));
app.use(cors());
app.use(express.json());

app.use("/api/paypal", paypalRoutes);

// Mount routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/token", userTokenRoute);
app.use("/api/paypal", paypalRoutes);
app.use("/api/categories", categoryRoutes);

// M-Pesa payment route
app.use("/api/mpesa", mpesaRoutes);


const PORT = process.env.PORT || 3001;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Trying a different port...`);
        const altPort = Number(PORT) + 1;
        app.listen(altPort, () => {
            console.log(`Server is running on port ${altPort}`);
        });
    } else {
        throw err;
    }
});