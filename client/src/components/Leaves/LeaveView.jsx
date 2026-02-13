import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./LeaveDetail.css";

const LeaveView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [leave, setLeave] = useState(null);

  useEffect(() => {
    fetchLeave();
  }, []);

  const fetchLeave = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/leave/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        setLeave(res.data.leave);
      }
    } catch (error) {
      console.error("Leave details error:", error);
    }
  };

  const updateStatus = async (status) => {
    try {
      await axios.put(
        `http://localhost:3000/leave/update/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      

      navigate("/admin-dashboard/leave");
    } catch (error) {
      console.error("Status update error:", error);
    }
  };

  if (!leave) return <p className="text-center mt-5">Loading...</p>;
  console.log("Leave status:", leave.status);

  return (
    <div className="container mt-4">
      <div className="leave-card shadow-sm">
        <h4 className="mb-3 text-primary">Leave Details</h4>

        <div className="info-row">
          <span>Name</span>
          <strong>{leave.name}</strong>
        </div>

        <div className="info-row">
          <span>Employee ID</span>
          <strong>{leave.employeeId}</strong>
        </div>

        <div className="info-row">
          <span>Leave Type</span>
          <strong>{leave.leave_type}</strong>
        </div>

        <div className="info-row">
          <span>Reason</span>
          <strong>{leave.reason}</strong>
        </div>

        <div className="info-row">
          <span>From</span>
          <strong>
            {new Date(leave.from_date).toLocaleDateString("en-IN")}
          </strong>
        </div>

        <div className="info-row">
          <span>To</span>
          <strong>
            {new Date(leave.to_date).toLocaleDateString("en-IN")}
          </strong>
        </div>

        <div className="info-row">
          <span>Status</span>
          <span className="badge bg-warning text-dark">
            {leave.status}
          </span>
        </div>

        {leave.status === "Pending" && (
          <div className="mt-4 d-flex gap-2">
            <button
              className="btn btn-success"
              onClick={() => updateStatus("approved")}
            >
              Accept
            </button>

            <button
              className="btn btn-danger"
              onClick={() => updateStatus("rejected")}
            >
              Reject
            </button>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default LeaveView;
