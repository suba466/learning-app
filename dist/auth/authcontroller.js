"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.login = exports.register = void 0;
const authservice_1 = require("./authservice");
const register = async (req, res) => {
    try {
        const user = await (0, authservice_1.registerUserService)(req.body);
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { user, token } = await (0, authservice_1.loginUserService)(email, password);
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });
    }
    catch (error) {
        res.status(401).json({ error: error.message });
    }
};
exports.login = login;
const forgotPassword = async (req, res) => {
    try {
        const isSent = await (0, authservice_1.forgotPasswordService)(req.body.email);
        if (isSent) {
            res.json({ message: "Reset link has been sent to your email id" });
        }
        else {
            res.status(404).json({ message: "This email id is not in our database. Please register first." });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (req, res) => {
    try {
        const token = req.header("x-reset-token");
        const { password } = req.body;
        if (!token) {
            throw new Error("Reset token is missing in headers");
        }
        await (0, authservice_1.resetPasswordService)(token, password);
        res.json({ message: "Password reset successful" });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.resetPassword = resetPassword;
//# sourceMappingURL=authcontroller.js.map