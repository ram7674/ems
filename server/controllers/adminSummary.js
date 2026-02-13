import db from "../config/db.js";

const getAdminSummary = async (req, res) => {
  try {
    const [[employees]] = await db.query(
      "SELECT COUNT(*) AS totalEmployees FROM employees"
    );

    const [[departments]] = await db.query(
      "SELECT COUNT(DISTINCT department) AS totalDepartments FROM employees"
    );

    const [[leaveApplied]] = await db.query(
      "SELECT COUNT(*) AS leaveApplied FROM leaves"
    );

    const [[leavePending]] = await db.query(
      "SELECT COUNT(*) AS leavePending FROM leaves WHERE status='Pending'"
    );

    const [[leaveApproved]] = await db.query(
      "SELECT COUNT(*) AS leaveApproved FROM leaves WHERE status='Approved'"
    );

    const [[leaveRejected]] = await db.query(
      "SELECT COUNT(*) AS leaveRejected FROM leaves WHERE status='Rejected'"
    );

    res.json({
      totalEmployees: employees.totalEmployees,
      totalDepartments: departments.totalDepartments,
      leaveApplied: leaveApplied.leaveApplied,
      leavePending: leavePending.leavePending,
      leaveApproved: leaveApproved.leaveApproved,
      leaveRejected: leaveRejected.leaveRejected,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getAdminSummary };
