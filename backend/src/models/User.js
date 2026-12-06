const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [2, "O nome deve ter pelo menos 2 caracteres"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Email inválido"]
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("User", userSchema);