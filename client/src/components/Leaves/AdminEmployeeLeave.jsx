import axios from "axios";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { useParams } from "react-router-dom";
import "./LeaveDetail.css";

const AdminEmployeeLeave = () => {
  const { id } = useParams();
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const fetchLeave = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/leave/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        console.log("API response:", res.data);

        if (res.data.success && res.data.leaves.length > 0) {
          let sno = 1;

          const formatted = res.data.leaves.map((leave) => ({
            sno: sno++,
            leave_type: leave.leave_type,
            from_date: new Date(leave.from_date).toLocaleDateString("en-IN"),
            to_date: new Date(leave.to_date).toLocaleDateString("en-IN"),
            reason: leave.reason,
            applied_time: new Date(leave.created_at).toLocaleDateString("en-IN"),
            status: leave.status,
          }));

          setLeaves(formatted);
        } else {
          setLeaves([]);
        }
      } catch (error) {
        console.error("Error fetching leaves:", error);
        setLeaves([]);
      }
    };

    fetchLeave();
  }, [id]);

  const columns = [
    { name: "S.No", selector: (row) => row.sno, width: "80px" },
    { name: "Leave Type", selector: (row) => row.leave_type },
    { name: "From Date", selector: (row) => row.from_date },
    { name: "To Date", selector: (row) => row.to_date },
    { name: "Reason", selector: (row) => row.reason },
    { name: "Applied Date", selector: (row) => row.applied_time },
    {
      name: "Status",
      cell: (row) => (
        <span
          className={`badge emp-leave-btn bg-${
            row.status === "Approved"
              ? "success"
              : row.status === "Rejected"
              ? "danger"
              : "warning"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="container-fluid mt-4">
      <div className="department-container">
      <h3 className="emp-leave-det">Employee Leave Details</h3>

      <DataTable
        columns={columns}
        data={leaves}
        pagination
        highlightOnHover
        striped
        noDataComponent="There are no records to display"
      />
      </div>
    </div>
  );
};

export default AdminEmployeeLeave;