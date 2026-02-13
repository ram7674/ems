import { useEffect, useState } from "react";
import SummaryCard from "../SummaryCard/SummaryCard";
import "./AdminSummary.css";

import {
  FaUsers,
  FaBuilding,
  FaFileAlt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";

const AdminSummary = () => {
  const [summary, setSummary] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    leaveApplied: 0,
    leavePending: 0,
    leaveApproved: 0,
    leaveRejected: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
          const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:3000/admin/summary", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setSummary(data);
      } catch (error) {
        console.error("Failed to fetch summary:", error);
      }
    };

    fetchSummary();
  }, []);

  return (
    <div className="admin-summary-container">
      <h2>Dashboard Overview</h2>
      <div className="dashboard-topCard">
        <SummaryCard
          icon={<FaUsers />}
          text="Total Employees"
          className="emp-card"
          number={summary.totalEmployees}
        />
        <SummaryCard
          icon={<FaBuilding />}
          text="Total Departments"
          className="dept-card"
          number={summary.totalDepartments}
        />
      </div>
      <h2>Leave Details</h2>
      <div className="leave-detailsCard">
        <SummaryCard
          icon={<FaFileAlt />}
          text="Leave Applied"
          className="applied-card"
          number={summary.leaveApplied}
        />
        <SummaryCard
          icon={<FaClock />}
          text="Leave Pending"
          className="pending-card"
          number={summary.leavePending}
        />
        <SummaryCard
          icon={<FaCheckCircle />}
          text="Leave Approved"
          className="approved-card"
          number={summary.leaveApproved}
        />
        <SummaryCard
          icon={<FaTimesCircle />}
          text="Leave Rejected"
          className="rejected-card"
          number={summary.leaveRejected}
        />
      </div>
    </div>
  );
};

export default AdminSummary;
