const errorMiddleware = (err, req, res, next) => {
    console.error(`[Error] ${err.name || "Error"}: ${err.message || "Erro interno"}`);

    if (
        err.type === "entity.parse.failed" ||
        (err instanceof SyntaxError && err.status === 400 && "body" in err)
    ) {
        return res.status(400).json({
            message: "JSON inválido no corpo da requisição"
        });
    }

    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(
            (error) => error.message
        );

        return res.status(400).json({
            message: "Erro de validação",
            errors
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            message: "Formato de dado inválido"
        });
    }

    if (err.code === 11000) {
        const isEmail = Boolean(err.keyPattern?.email || err.keyValue?.email);
        return res.status(409).json({
            message: isEmail ? "Email já cadastrado" : "Registro duplicado"
        });
    }

    const statusCode = err.statusCode || err.status || 500;

    if (statusCode >= 500) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        });
    }

    return res.status(statusCode).json({
        message: err.message || "Requisição inválida"
    });
};

module.exports = errorMiddleware;