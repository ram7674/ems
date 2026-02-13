import db from "../config/db.js";

// Add Salary
const addSalary = async (req, res) => {
  const { employeeId, allowances, basicSalary, deductions, payDate } = req.body;
  // console.log("Request body:", req.body);

  try {
    if (!employeeId || !basicSalary || !payDate) {
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields" });
    }

    const totalSalary =
      Number(basicSalary) + Number(allowances || 0) - Number(deductions || 0);

    const [result] = await db.execute(
      `INSERT INTO salaries 
       (employee_id, allowance, basic_salary, deductions, net_salary, pay_date) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        employeeId,
        allowances || 0,
        basicSalary,
        deductions || 0,
        totalSalary,
        payDate,
      ]
    );

    // console.log("Salary added successfully", result.insertId);
    return res
      .status(201)
      .json({ success: true, message: "Salary added successfully" });
  } catch (error) {
    console.error("Error adding salary:", error.message);
    return res.status(500).json({ success: false, error: error.message });
  }
};

// Get all Salaries
const getSalaries = async (req, res) => {
  try {
    const { id } = req.params;
    const [salaries] = await db.execute(
      `
        SELECT 
          s.id,
          e.employeeId,
          s.allowance,
          s.basic_salary,
          s.deductions,
          s.net_salary,
          s.pay_date
        FROM salaries s
        JOIN employees e ON s.employee_id = e.id
        WHERE s.employee_id = ?
      `,
      [id]
    );

    return res.status(200).json({ success: true, salaries });
  } catch (error) {
    console.error("Error fetching salaries:", error);
    return res
      .status(500)
      .json({ success: false, error: "Failed to fetch salaries" });
  }
};

const getMySalary = async (req, res) => {
  try {
    const userId = req.user.id;

    // Step 1: find employee id from user id
    const [empRows] = await db.execute(
      "SELECT id FROM employees WHERE userId = ?",
      [userId]
    );

    if (empRows.length === 0) {
      return res.json({ success: true, salaries: [] });
    }

    const employeeId = empRows[0].id;

    // Step 2: fetch salary using employee id
    const [salaries] = await db.execute(
      `SELECT id, employee_id, basic_salary, allowance, deductions, net_salary, pay_date
       FROM salaries
       WHERE employee_id = ?
       ORDER BY pay_date DESC`,
      [employeeId]
    );

    res.json({ success: true, salaries });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// Export multer middleware and controller
export { addSalary, getSalaries, getMySalary };