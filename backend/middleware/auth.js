const jwt = require("jsonwebtoken");

const SECRET_KEY = "idor_demo_secret_nhom1";

function verifyToken(req, res, next) {

    const authHeader =
        req.headers.authorization;

    if (!authHeader) {
        return res
            .status(401)
            .json({
                message: "Token missing"
            });
    }

    const token =
        authHeader.split(" ")[1];

    try {

        const decoded =
            jwt.verify(
                token,
                SECRET_KEY
            );

        req.user = decoded;

        next();

    } catch {

        return res
            .status(401)
            .json({
                message: "Invalid token"
            });
    }
}

module.exports = {
    verifyToken,
    SECRET_KEY
};