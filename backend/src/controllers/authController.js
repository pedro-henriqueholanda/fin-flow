const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_NAME_LENGTH = 2;
const MIN_PASSWORD_LENGTH = 6;

const isPlainObject = (value) =>
    Boolean(value) && typeof value === "object" && !Array.isArray(value);

const register = async (req, res, next) => {
    try {
        if (!isPlainObject(req.body)) {
            return res.status(400).json({ message: "Corpo da requisição inválido" });
        }

        const { name, email, password } = req.body;
        const errors = [];

        if (typeof name !== "string" || name.trim().length < MIN_NAME_LENGTH) {
            errors.push("O nome deve ter pelo menos 2 caracteres");
        }

        if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
            errors.push("Informe um e-mail válido");
        }

        if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
            errors.push("A senha deve ter pelo menos 6 caracteres");
        }

        if (errors.length > 0) {
            return res.status(400).json({
                message: errors[0],
                errors
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({ message: "Email já cadastrado" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Usuário criado com sucesso",
            userId: user._id
        });
    } catch (error) {
        return next(error);
    }
};

const login = async (req, res, next) => {
    try {
        if (!isPlainObject(req.body)) {
            return res.status(400).json({ message: "Corpo da requisição inválido" });
        }

        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            !EMAIL_REGEX.test(email.trim()) ||
            typeof password !== "string" ||
            password.length === 0
        ) {
            return res.status(400).json({ message: "Email e senha válidos são obrigatórios" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({ message: "Email ou senha inválidos" });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: "Email ou senha inválidos" });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d", algorithm: "HS256" }
        );

        return res.json({ token });
    } catch (error) {
        return next(error);
    }
};

module.exports = { register, login };