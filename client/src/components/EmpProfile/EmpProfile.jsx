import React, { useState } from "react";
import "../../assets/styles/viewEmp.css";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

const EmpProfile = () => {
  const { id } = useParams();
  const [employees, setEmployees] = useState(null);

  useEffect(() => {
    const FetchEmployees = async () => {
      console.log("Starting fetch...");
      try {
        const res = await axios.get(`http://localhost:3000/employee/emp-profile/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        // console.log("Fetched ID from params:", id);
        if (res.data.success) {
          setEmployees(res.data.employee);
        }
      } catch (error) {
        if (error.res && !error.res.data.success) {
          alert(error.res.data.error);
        }
      }
    };

    FetchEmployees();
  }, [id]);

  return (
    <>
      {employees ? (
        <div className="container-fluid emp-container">
          <div className="employee-card-v2">
            {/* Visual Header */}
            <div className="card-header-v2">
                <h2 className="emp-name text-capitalize">
                  {employees.employee_name}
                </h2>
              <img
                src={`http://localhost:3000/uploads/${employees?.profile_img}`}
                alt="Profile"
                className="profile-img-v2"
              />
            </div>

            <div className="profile-body">
              <div className="info-grid">
                {/* Row 1 */}
                <div className="info-item">
                  <span className="info-label">ID Number</span>
                  <span className="info-value">#{employees.employeeId}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value text-muted">
                    {employees.email}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Annual Salary</span>
                  <span className="info-value salary-highlight">
                    ₹{parseFloat(employees.salary).toLocaleString()}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Designation</span>
                  <span className="info-value text-muted">
                    {employees.designation}
                  </span>
                </div>

                {/* Row 2 */}
                <div className="info-item">
                  <span className="info-label">Department Name</span>
                  <span className="info-value text-muted">
                    {employees.depart_name}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Date of Birth</span>
                  <span className="info-value">
                    {new Date(employees.dob).toLocaleDateString("en-GB")}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Gender</span>
                  <span className="info-value">{employees.gender}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status</span>
                  <span className="info-value">{employees.maritalStatus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>loading...</div>
      )}
    </>
  );
};

export default EmpProfile;
