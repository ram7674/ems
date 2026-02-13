import db from "../config/db.js";

// add leaves
const AddEmployeeLeave = async (req, res) => {
  const { leave_type, from_date, to_date, reason } = req.body;

  if (!req.user?.id) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const [result] = await db.execute(
      `INSERT INTO leaves (user_id, leave_type, from_date, to_date, reason)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user.id, leave_type, from_date, to_date, reason]
    );

    return res.status(200).json({
      success: true,
      message: "Leave added successfully",
    });
  } catch (err) {
    console.error("DB ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Database error",
    });
  }
};

// get emppoyee leave when the employee leave clicks 
const getLeave = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const [leaves] = await db.execute(
      `
      SELECT 
        leaves.id,
        leaves.leave_type,
        leaves.from_date,
        leaves.to_date,
        leaves.reason,
        leaves.status,
        leaves.created_at
      FROM leaves
      WHERE leaves.user_id = ?
      ORDER BY leaves.created_at DESC
      `,
      [req.user.id]
    );

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// get all leaves
const getAllLeave = async (req, res) => {
  try {
    const { status } = req.query;

    let sql = `
      SELECT 
        leaves.id,
        leaves.leave_type,
        leaves.from_date,
        leaves.to_date,
        leaves.reason,
        leaves.status,
        leaves.created_at,
        users.name AS employee_name
      FROM leaves
      JOIN users ON leaves.user_id = users.id
    `;

    const params = [];

    if (status) {
      sql += " WHERE leaves.status = ?";
      params.push(status);
    }

    sql += " ORDER BY leaves.created_at DESC";

    const [leaves] = await db.execute(sql, params);
    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

// get view leave by id
const getLeaveById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.execute(
      `
      SELECT 
        leaves.id,
        leaves.leave_type,
        leaves.from_date,
        leaves.to_date,
        leaves.reason,
        leaves.status,
        users.name,
        employees.employeeId,
        departments.department_name AS department
      FROM leaves
      JOIN users ON leaves.user_id = users.id
      JOIN employees ON employees.userId = users.id
      JOIN departments ON employees.department = departments.id
      WHERE leaves.id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Leave not found",
      });
    }

    res.status(200).json({
      success: true,
      leave: rows[0],
    });
  } catch (error) {
    console.error("getLeaveById error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// update status accept or reject
const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.execute(
      `UPDATE leaves SET status = ? WHERE id = ?`,
      [status, id]
    );

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

const getLeavesByEmployeeId = async (req, res) => {
  try {
    const { id } = req.params;

    const [leaves] = await db.execute(
      "SELECT * FROM leaves WHERE user_id = ? ORDER BY created_at DESC",
      [id]
    );

    res.json({ success: true, leaves });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};








export { AddEmployeeLeave, getLeave, getAllLeave, getLeaveById, updateLeaveStatus, getLeavesByEmployeeId };