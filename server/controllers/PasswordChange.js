import db from "../config/db.js";
import bcrypt from "bcrypt";

const changePassword = async (req, res) => {
  try {
    const userId = req.user.id; // from authMiddleware
    const { old_password, new_password } = req.body;

    // 1. Get current password from DB
    const [rows] = await db.execute(
      "SELECT password FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const storedPassword = rows[0].password;

    // 2. Compare old password
    const isMatch = await bcrypt.compare(old_password, storedPassword);

    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Old password is incorrect" });
    }

    // 3. Hash new password
    const hashedPassword = await bcrypt.hash(new_password, 10);

    // 4. Update password in DB
    await db.execute("UPDATE users SET password = ? WHERE id = ?", [
      hashedPassword,
      userId,
    ]);

    res.json({ success: true, message: "Password changed successfully" });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


export {changePassword};