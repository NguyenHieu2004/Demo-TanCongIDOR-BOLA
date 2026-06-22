const express = require("express");
const fs = require("fs-extra");

const {
    verifyToken
} = require("../middleware/auth");

const router = express.Router();

router.get(
    "/files/:id",
    verifyToken,
    async (req, res) => {

        const db =
            await fs.readJson("./db.json");

        const file =
            db.files.find(
                f => f.fileId == req.params.id
            );

        console.log(
            "[FILE]",
            "Logged User:",
            req.user.id,
            "Requested File:",
            req.params.id
        );

        if (!file) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        res.json(file);
    }
);

module.exports = router;