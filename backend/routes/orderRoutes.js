const express = require("express");
const fs = require("fs-extra");

const {
    verifyToken
} = require("../middleware/auth");

const router = express.Router();

router.get(
    "/orders/:id",
    verifyToken,
    async (req, res) => {

        const db =
            await fs.readJson("./db.json");

        const order =
            db.orders.find(
                o => o.orderId == req.params.id
            );

        console.log(
            "[ORDER]",
            "Logged User:",
            req.user.id,
            "Requested Order:",
            req.params.id
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json(order);
    }
);

module.exports = router;