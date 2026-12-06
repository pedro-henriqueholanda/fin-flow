const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token não fornecido"
        });
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer" || !parts[1]) {
        return res.status(401).json({
            message: "Formato de token inválido"
        });
    }

    const token = parts[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        if (!decoded || typeof decoded !== "object" || !decoded.userId) {
            return res.status(401).json({
                message: "Token inválido ou expirado"
            });
        }

        req.userId = decoded.userId;

        return next();
    } catch (error) {
        return res.status(401).json({
            message: "Token inválido ou expirado"
        });
    }
};

module.exports = authMiddleware;