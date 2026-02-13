import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";
import axios from "axios";
import "./LeaveDetail.css";

const Leaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");

  useEffect(() => {
    fetchLeaves();
  }, [activeTab]);

  const fetchLeaves = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/leave/all?status=${activeTab}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      if (res.data.success) {
        let sno = 1;
        const data = res.data.leaves.map((leave) => ({
          id: leave.id,
          sno: sno++,
          leave_type: leave.leave_type,
          name: leave.employee_name,
          from_date: new Date(leave.from_date).toLocaleDateString("en-IN"),
          to_date: new Date(leave.to_date).toLocaleDateString("en-IN"),
          reason: leave.reason,
          applied_time: new Date(leave.created_at).toLocaleDateString("en-IN"),
          status: leave.status,
        }));

        setLeaves(data);
      }
    } catch (error) {
      console.error("Manage leave error:", error);
    }
  };

  const columns = [
    { name: "S.No", selector: (row) => row.sno },
    { name: "Name", selector: (row) => row.name },
    { name: "Leave Type", selector: (row) => row.leave_type },
    { name: "From", selector: (row) => row.from_date },
    { name: "To", selector: (row) => row.to_date },
    { name: "Reason", selector: (row) => row.reason },
    { name: "Applied", selector: (row) => row.applied_time },
    {
      name: "Status",
      cell: (row) => {
        const status = row.status?.toLowerCase().trim();
        return (
          <span
            className={`badge bg-${
              status === "approved"
                ? "success"
                : status === "rejected"
                  ? "danger"
                  : "warning"
            }`}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      name: "View",
      cell: (row) => (
        <Link
          to={`/admin-dashboard/leave/view/${row.id}`}
          className="btn btn-sm btn-primary"
        >
          View
        </Link>
      ),
    },
  ];

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-12">
          <div className="card-leaves">
            <div className="p-3 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="text-primary mb-0">Manage Leaves</h4>

                <div>
                  <button
                    className={`btn btn-warning me-2 ${
                      activeTab === "pending" ? "fw-bold" : ""
                    }`}
                    onClick={() => setActiveTab("pending")}
                  >
                    Pending
                  </button>

                  <button
                    className={`btn btn-success me-2 ${
                      activeTab === "approved" ? "fw-bold" : ""
                    }`}
                    onClick={() => setActiveTab("approved")}
                  >
                    Approved
                  </button>

                  <button
                    className={`btn btn-danger ${
                      activeTab === "rejected" ? "fw-bold" : ""
                    }`}
                    onClick={() => setActiveTab("rejected")}
                  >
                    Rejected
                  </button>
                </div>
              </div>
              <DataTable
                columns={columns}
                data={leaves}
                pagination
                highlightOnHover
                striped
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaves;
