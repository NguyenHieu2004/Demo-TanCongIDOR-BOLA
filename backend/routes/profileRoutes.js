const express = require("express");
const fs = require("fs-extra");

const {
    verifyToken
} = require("../middleware/auth");

const router =
    express.Router();

router.get(
    "/profile/:id",
    verifyToken,
    async (req, res) => {

        const db =
            await fs.readJson(
                "./db.json"
            );

        const profile =
            db.profiles.find(
                p =>
                    p.userId ==
                    req.params.id
            );

        console.log(
            "[PROFILE]",
            "Logged User:",
            req.user.id,
            "Requested:",
            req.params.id
        );

        res.json(profile);
    }
);

module.exports = router;