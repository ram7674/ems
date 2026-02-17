import axios from "axios";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { Link } from "react-router-dom";
import '../../assets/styles/EmpLeaves.css'

const EmpLeave = () => {
  const [leaves, setLeaves] = useState([]);
  const [filteredLeaves, setFilteredLeaves] = useState([]);

  useEffect(() => {
    const fetchLeave = async () => {
      try {
        const res = await axios.get("http://localhost:3000/leave", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (res.data.success) {
          let sno = 1;

          const data = res.data.leaves.map((leave) => ({
            id: leave.id,
            sno: sno++,
            leave_type: leave.leave_type,
            from_date: new Date(leave.from_date).toLocaleDateString("en-IN"),
            to_date: new Date(leave.to_date).toLocaleDateString("en-IN"),
            reason: leave.reason,
            applied_time: new Date(leave.created_at).toLocaleDateString("en-IN"),
            status: leave.status,
          }));

          setLeaves(data);
          setFilteredLeaves(data);
        }
      } catch (error) {
        console.log("Error fetching leave data:", error);
      }
    };

    fetchLeave();
  }, []);

  // 🔍 Filter by status
  const handleFilter = (e) => {
    const value = e.target.value.toLowerCase();

    const filtered = leaves.filter((leave) =>
      leave.status.toLowerCase().includes(value)
    );

    setFilteredLeaves(filtered);
  };

  const columns = [
    { name: "S.No", selector: (row) => row.sno },
    { name: "User Id", selector: (row) => row.id },
    { name: "Leave Type", selector: (row) => row.leave_type },
    { name: "From Date", selector: (row) => row.from_date },
    { name: "To Date", selector: (row) => row.to_date },
    { name: "Reason", selector: (row) => row.reason },
    { name: "Applied Date", selector: (row) => row.applied_time },
    { name: "Status", selector: (row) => row.status },
  ];

  return (
    <div className="container-fluid mt-4">
      <div className="department-container">
        <div className="row mb-3">
          <div className="col-12 d-flex justify-content-between align-items-center">
            <h3 className="emp-leave-tit">Manage Leaves</h3>
            <Link to="/employee-dashboard/emp-leave/add-leave">
              <button className="emp-leave-btn">Add New Leave</button>
            </Link>
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-12 col-md-6">
            <input
              type="text"
              className="emp-form-control"
              placeholder="🔍 Search by Status"
              onChange={handleFilter}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <DataTable
              columns={columns}
              data={filteredLeaves}
              pagination
              highlightOnHover
              striped
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpLeave;
