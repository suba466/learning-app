import crypto from "crypto";
import { User } from "../models/usermodel";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateToken } from "../utils/token";
import { sendResetEmail } from "../utils/email";
import { PasswordReset } from "../models/passwordResetmodel";
import { PasswordHistory } from "../models/passwordHistoryModel";
import { validatePassword } from "../utils/validation";

export const forgotPasswordService = async (email: string, ipAddress: string): Promise<boolean> => {
  const user = await User.findOne({ where: { email } });

  if (!user) return false;

  const { token, hash } = generateToken();

  const EXPIRATION_TIME = 3 * 60 * 1000; // 3 minutes

  await PasswordReset.create({
    user_id: user.id,
    token_hash: hash,
    expires_at: new Date(Date.now() + EXPIRATION_TIME),
    ip_address: ipAddress
  });

  const link = `http://localhost:3000/reset-password?token=${token}`;

  await sendResetEmail(user.email, link);

  return true;
};

export const resetPasswordService = async (
  token: string,
  password: string
) => {
  const hash = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const record = await PasswordReset.findOne({
    where: { token_hash: hash, used: false }
  });

  if (!record || record.expires_at < new Date()) {
    throw new Error("Expired token");
  }

  const user = await User.findByPk(record.user_id);

  if (!user) {
    throw new Error("User found in reset record no longer exists");
  }

  // 1. Validate password requirements
  console.log(`Validating password for user ${user.id}...`);
  if (!validatePassword(password)) {
    throw new Error(
      "Password must be 6-16 characters long, start with a capital letter, and include a number and special character."
    );
  }

  // 2. Ensure password is unique (Check against current and historical passwords)
  const isSameAsCurrent = await comparePassword(password, user.password).catch(() => false);
  if (isSameAsCurrent) {
    throw new Error("This is your current password. Please choose a new one.");
  }

  const history = await PasswordHistory.findAll({ where: { user_id: user.id } });
  for (const entry of history) {
    const isSameAsOld = await comparePassword(password, entry.password_hash).catch(() => false);
    if (isSameAsOld) {
      throw new Error("This password has been used by you before. Please choose a completely new one.");
    }
  }

  console.log("Validation passed. Updating password...");
  
  // Save current password to history before updating
  await PasswordHistory.create({
    user_id: user.id,
    password_hash: user.password
  });

  user.password = await hashPassword(password);
  await user.save();

  record.used = true;
  await record.save();
};