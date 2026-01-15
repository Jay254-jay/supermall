const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { verifyToken } = require('../utils/token');

exports.getShoppingCart = async (req, res) => {
    const userId = req.params.userId;
    try {
        const cart = await prisma.cart.findUnique({
            where: { userId: parseInt(userId) },
            include: { items: { include: { product: true } } },
        });
        res.json(cart || { userId: parseInt(userId), items: [] }); // Return empty cart if none exists
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching shopping cart." });
    }
};

exports.addToCart = async (req, res) => {
    const { customerId, productId, quantity } = req.body;
    try {
        const cart = await prisma.cart.upsert({
            where: { userId: parseInt(customerId) },
            update: {},
            create: { userId: parseInt(customerId) },
        });

        const updatedCartItem = await prisma.cartItem.upsert({
            where: { cartId_productId: { cartId: cart.id, productId: parseInt(productId) } },
            update: { quantity: { increment: parseInt(quantity) } },
            create: {
                cartId: cart.id,
                productId: parseInt(productId),
                quantity: parseInt(quantity),
            },
        });

        res.json(updatedCartItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error adding product to cart." });
    }
};

exports.removeFromCart = async (req, res) => {
    const productId = req.params.productId;
    const userId = req.params.userId;
    try {
        const cart = await prisma.cart.findUnique({ where: { userId: parseInt(userId) } });
        if (cart) {
            await prisma.cartItem.delete({
                where: { cartId_productId: { cartId: cart.id, productId: parseInt(productId) } },
            });
            res.json({ message: "Product removed from cart." });
        } else {
            res.status(404).json({ message: "Cart not found." });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error removing product from cart." });
    }
};

exports.buy = async (req, res) => {
    const customerId = parseInt(req.params.id);
    const { address } = req.body;

    try {
        const cart = await prisma.cart.findUnique({
            where: { userId: customerId },
            include: { items: { include: { product: true } } },
        });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "Cart is empty." });
        }

        const newOrder = await prisma.order.create({
            data: {
                userId: customerId,
                address,
                status: 'PENDING',
                items: {
                    create: cart.items.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.product.price, // Capture price at time of order
                    })),
                },
            },
        });

        // Clear the cart after creating the order
        await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

        res.status(201).json(newOrder);
    } catch (err) {
        console.error('Error creating order:', err);
        res.status(500).json({ message: 'Error creating order.' });
    }
};
