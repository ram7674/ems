import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../../assets/styles/EmpLeaves.css'

const EmpLeaveAdd = () => {

  const [formData, setFormData] = useState({
    leave_type: "",
    from_date: "",
    to_date: "",
    reason: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/leave/add",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data?.success) {
        navigate("/employee-dashboard/emp-leave");
      } else {
        alert("Submission failed");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong");
    } 
  };

  return (
    <div className="container-fluid emp-mainCard">
      <div className="row justify-content-center">
        <div className="col-10 col-md-8 card shadow-sm p-4">
          <h4 className="leave-add-titl text-center mb-3">Request for Leave</h4>

          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Leave Type</label>
              <select
                className="form-select"
                name="leave_type"
                onChange={handleChange}
                required
              >
                <option value="">Select Leave Type</option>
                <option value="Sick">Sick Leave</option>
                <option value="Casual">Casual Leave</option>
                <option value="Annual">Annual Leave</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control"
                name="from_date"
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-control"
                name="to_date"
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Reason</label>
              <textarea
                className="form-control"
                name="reason"
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            <div className="col-12">
              <button
                type="submit"
                className="leave-sub-btn w-100"
              >
                Leave Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmpLeaveAdd;
