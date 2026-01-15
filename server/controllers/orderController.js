const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: { user: true, items: { include: { product: true } } },
        });
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching orders." });
    }
};

exports.getOrderById = async (req, res) => {
    const orderId = req.params.id;
    try {
        const order = await prisma.order.findUnique({
            where: { id: parseInt(orderId) },
            include: { items: { include: { product: true } } },
        });
        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching order." });
    }
};

exports.updateOrder = async (req, res) => {
    const orderId = req.params.id;
    const { status } = req.body; // Assuming only status can be updated
    try {
        const updatedOrder = await prisma.order.update({
            where: { id: parseInt(orderId) },
            data: { status },
        });
        res.json(updatedOrder);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error updating order." });
    }
};

exports.getPastOrdersByCustomerID = async (req, res) => {
    const customerId = req.params.id;
    try {
        const orders = await prisma.order.findMany({
            where: {
                userId: parseInt(customerId),
                status: { not: 'PENDING' } // Example: any status other than pending
            },
            include: { items: { include: { product: true } } },
        });
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching past orders." });
    }
};

exports.deleteOrder = async (req, res) => {
    const orderId = req.params.id;
    try {
        // Prisma cascading delete will handle OrderItems
        await prisma.order.delete({ where: { id: parseInt(orderId) } });
        res.status(200).json({ message: "Order deleted successfully." });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error deleting order." });
    }
};
// Note: Other functions like createOrder, addProductToOrder, etc., were not fully implemented
// as they depend on business logic not present in the original model files. They would
// follow a similar async/await pattern with try/catch blocks.