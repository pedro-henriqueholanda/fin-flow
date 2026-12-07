const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

const ALLOWED_FIELDS = ["type", "value", "category", "description", "date"];

const isPlainObject = (value) =>
    Boolean(value) && typeof value === "object" && !Array.isArray(value);

const createTransaction = async (req, res, next) => {
    try {
        if (!isPlainObject(req.body)) {
            return res.status(400).json({
                message: "Corpo da requisição inválido"
            });
        }

        const { type, value, category, description, date } = req.body;

        const transaction = await Transaction.create({
            type,
            value,
            category,
            description,
            date,
            user: req.userId
        });

        return res.status(201).json(transaction);
    } catch (error) {
        return next(error);
    }
};

const getTransactions = async (req, res, next) => {
    try {
        const transactions = await Transaction.find({
            user: req.userId
        }).sort({ date: -1 });

        res.json(transactions);
    } catch (error) {
        next(error);
    }
};

const getTransaction = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "ID de transação inválido"
            });
        }

        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.userId
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transação não encontrada"
            });
        }

        res.json(transaction);
    } catch (error) {
        next(error);
    }
};

const updateTransaction = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "ID de transação inválido"
            });
        }

        if (!isPlainObject(req.body)) {
            return res.status(400).json({
                message: "Corpo da requisição inválido"
            });
        }

        const updateData = {};
        for (const field of ALLOWED_FIELDS) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "Informe ao menos um campo válido para atualização"
            });
        }

        const transaction = await Transaction.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.userId
            },
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                message: "Transação não encontrada"
            });
        }

        return res.json(transaction);
    } catch (error) {
        return next(error);
    }
};

const deleteTransaction = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "ID de transação inválido"
            });
        }

        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transação não encontrada"
            });
        }

        res.json({
            message: "Transação excluída com sucesso"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTransaction,
    getTransactions,
    getTransaction,
    updateTransaction,
    deleteTransaction
};