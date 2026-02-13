----------client-------------
==>create react app
    npm create vite@latest my-app
==>packages: 
    npm install react-router-dom
-----------------*----------------



----------server-------------
==>packages
   npm install cors express bcrypt jsonwebtoken mysql2 nodemon multer
-----------------*----------------


------------mysql------------
==>Register talbe (users):
    CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'employee') NOT NULL,
        profile_image VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
-----------------*----------------




----------doutes-----------
==> Why EMS Typically Has Only a Login Page?
    In most corporate or admin-controlled systems, employees do not self-register. Instead
    Admins (or HR) create accounts for new employees.
    Employees are only given login access with their pre-assigned credentials.
    This ensures better security and control over who enters the system.
-----------------*----------------




-----------------*----------------
 ==>   authcontroller = login

    all doen check this pages only
    1) context (authcontext.jsx)
    2) authcontext.jsx is wrap the main.jsx ----here (Children) is Capatal edite the small letter (capital) letter.
    3) add the employe-dashboard 
    4) middleware ----authmeddleware.js
-----------------*----------------



-----------------*----------------
  ==> in dashboard first create the department department => employee => leaves => salary => 
-----------------*----------------



departmentList.jsx = department.jsx




----------------- pages information ----------------
==> Department
   1) first create the Department.Jsx
     inside this there is several page like
     1) create-new-Department, 
     2) after create new department show the data below like table.(using DepartmentColumns.jsx) component.
     3) edit-Btn,
     4) delete-Btn

     1.1) create-new-Department if i click the create-new-Department btn show the (DepartmentAdd.jsx) page and shows the form to enter the data here maintain the server.js files also  (DepartmentAdd.js)
     
     1.2) DepartmentHealper.jsx this is the saparate folder to create the DataTable to show the tables data. this is import the Department.Jsx 

     1.3)  edit-Btn
          step-1 ==> create the basic editeDepartment.jsx page
          step-2 ==> department.jsx component pass the id params to the "action: <DepartmentButtons id={dep.id} /> like this"
          step-3 ==> departmentColumns.jsx passing props to the DepartmentButtons component {id} like this. and the onClick event to navigate based to the "id" like this onClick={() => navigate(`/admin-dashboard/departments/${id}`)}
          step-4 ==>routers/department.js component create the route so its already privious data show the inputs so first create the get router the data to the editDepartment.js if i click the edit button shows the editDepartment.jsx component.
          step-5 ==> what we addDepartment.jsx form data is added edit button based on id show the data to the inputs based on id
          step-6 ==> after handleSubmin button to eddited data save to the same id update that data.

    2) delete btn
       step-1 ==>move to the departmentColumns.jsx page and inplement the handleDelete function pass id to write the handleDelete funtion implement the try catch block.
       step-2 ==> Department.jsx page implement the onDepartmentDelete function to fileter the deleted id to store the data variable.
       step-3 ==>
       step-4 ==>
       step-5 ==>
       step-6 ==>


==> Employee page
    1) Add new Employee
        step-1 => add new employee form inside all inputs fill the data but the department we can't do that so fetch the backend department(EmployeeHelper.jsx) data and and using the inside the (employeeAdd.jsx) component inside the select option map to get the all departments data  
    
    2) fetch the employee data
       step-1 => 

-----------------*----------------







==>    steps to create the employee dashboard 






















==> mistakes

1) final mistakes employee views buttons remove the password and also remove employeeController.js file also remove the password fields.

















==> ***************** note how to work all leaves submit form full information step by step ******************** <==

🧩 OVERALL FLOW (Big Picture)
EmpLeaveAdd (React Form)

1️⃣ React Component (EmpLeaveAdd.jsx)
   ↓
2️⃣ Axios POST request
   ↓
3️⃣ Express server (app.js)
   ↓
4️⃣ Leaves Router
   ↓
5️⃣ Controller (EmployeeLeave)
   ↓
6️⃣ MySQL Database
   ↓
7️⃣ Response back to React
   ↓
8️⃣ Navigation happens
Now let’s go FILE BY FILE in correct execution order 

1️⃣ FRONTEND – Fix & Upgrade Your Current Code
❌ Problem in your current code
<Link to="/employee-dashboard/emp-leave">
  <button type="submit">Submit</button>
</Link>


👉 This breaks form submit
Link will navigate before API call

✅ Correct Way (Professional)
A. Use useState
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

B. Updated Component (WORKING VERSION)
const EmpLeaveAdd = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    leave_type: "",
    from_date: "",
    to_date: "",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/leaves",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("Leave request submitted successfully");
      navigate("/employee-dashboard/emp-leave");

    } catch (error) {
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      {/* your same inputs with onChange */}
    </form>
  );
};


👉 Now your form actually sends data

2️⃣ BACKEND – Node.js + Express
A. Install dependencies
npm install express mysql2 cors jsonwebtoken dotenv

B. Database Connection (db.js)
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "ems_db",
});

module.exports = db;

C. JWT Middleware (verifyToken.js)
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
};

D. Leave API Route
const express = require("express");
const router = express.Router();
const db = require("../db");
const verifyToken = require("../middleware/verifyToken");

router.post("/leaves", verifyToken, (req, res) => {
  const { leave_type, from_date, to_date, reason } = req.body;
  const userId = req.user.id;

  const sql = `
    INSERT INTO leaves 
    (user_id, leave_type, from_date, to_date, reason, status)
    VALUES (?, ?, ?, ?, ?, 'Pending')
  `;

  db.query(
    sql,
    [userId, leave_type, from_date, to_date, reason],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Leave applied successfully" });
    }
  );
});

module.exports = router;

3️⃣ DATABASE – MySQL (MOST IMPORTANT)
A. Create Database
CREATE DATABASE ems_db;
USE ems_db;

B. Users Table (Required)
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100),
  password VARCHAR(255),
  role ENUM('Employee','Admin')
);

C. Leaves Table (CORE TABLE)
CREATE TABLE leaves (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  leave_type VARCHAR(50),
  from_date DATE,
  to_date DATE,
  reason TEXT,
  status ENUM('Pending','Approved','Rejected') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

4️⃣ HOW DATA MOVES (EXPLAIN LIKE INTERVIEW)

1️⃣ Employee fills leave form
2️⃣ React sends POST request
3️⃣ Token identifies logged-in user
4️⃣ Backend inserts leave with Pending status
5️⃣ Admin later approves / rejects
6️⃣ Employee sees updated status

5️⃣ COMMON MISTAKES (YOU AVOIDED MOST 💪)

❌ Using <Link> instead of submit
❌ Free-text leave type
❌ No status column
❌ No user relation
❌ No auth token

You’re doing better than most freshers already.

6️⃣ WHAT YOU SHOULD DO NEXT 🚀

Pick ONE:

1️⃣ Leave List page (GET leaves + table UI)
2️⃣ Admin Approve / Reject flow
3️⃣ Leave validation (date rules)
4️⃣ Full EMS schema (Salary + Profile)

Reply with 1 / 2 / 3 / 4
We’ll finish this EMS end-to-end like a real product 🔥







==> steps to create password 
  1. create the EmpSettings page 
  2. create the server page 
     app.use("/user", userRoutes);
  3. crete the router
    router.post("/change-password", authMiddleware, changePassword)
  4. controllers/userController.js (or authController)
    from myswl db

6️⃣ Interview explanation (very important)

If interviewer asks:

“How did you implement change password?”

You answer:

I created a protected API using JWT authentication.
The API verifies the user’s old password using bcrypt.compare,
then hashes the new password with bcrypt.hash and updates it in MySQL.
This ensures secure password storage and prevents plaintext exposure.














