import React, { useState } from "react";
import axios from "axios";
import "../../assets/styles/adminSettings.css";

const EmpSettings = () => {
  const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // password match validation
    if (formData.new_password !== formData.confirm_password) {
      alert("New password and confirm password must match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/user/change-password",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data.success) {
        alert("Password changed successfully");
        setFormData({
          old_password: "",
          new_password: "",
          confirm_password: "",
        });
      }
    } catch (error) {
      console.error(error);
      alert("Failed to change password");
    }
  };

  return (
    <div className="container-fluid emp-mainCard">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4 card admin-set-card shadow-sm p-4">
          <h4 className="admin-title text-center mb-3">Change Password</h4>

          <form className="row g-3" onSubmit={handleSubmit}>
            <div className="col-12">
              <label className="form-label">Old Password</label>
              <input
                type="password"
                className="form-control"
                name="old_password"
                value={formData.old_password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <button type="submit" className="admin-btn w-100 fw-bold">
                Change Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmpSettings;
