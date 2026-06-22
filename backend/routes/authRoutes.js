const express = require("express");
const fs = require("fs-extra");
const jwt = require("jsonwebtoken");

const {
    SECRET_KEY
} = require("../middleware/auth");

const router =
    express.Router();

router.post(
    "/login",
    async (req, res) => {

        const {
            username,
            password
        } = req.body;

        const db =
            await fs.readJson(
                "./db.json"
            );

        const user =
            db.users.find(
                u =>
                    u.username === username &&
                    u.password === password
            );

        if (!user) {

            return res
                .status(401)
                .json({
                    message:
                        "Sai tài khoản"
                });
        }

        const token =
            jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                SECRET_KEY,
                {
                    expiresIn: "1h"
                }
            );

        res.json({
            token,
            user
        });
    }
);

module.exports = router;