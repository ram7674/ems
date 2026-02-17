import { useNavigate } from "react-router-dom";
import axios from "axios";

export const DepartmentButtons = ({ id, onDepartmentDelete }) => {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const confirm = window.confirm("Do you want to delete?");
    if (confirm) {
      try {
        const res = await axios.delete(
          `http://localhost:3000/department/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (res.data.success) {
          onDepartmentDelete(id); // ✅ Inform parent to update UI
        }
      } catch (error) {
        alert(
          error?.response?.data?.error || "Error deleting department."
        );
      }
    }
  };

  return (
    <div className="flex gap-2">
      <button
        className="deb-edit-bts"
        onClick={() => navigate(`/admin-dashboard/departments/${id}`)}
      >
        Edit
      </button>
      <button
        className="deb-delete-bts"
        onClick={() => handleDelete(id)}
      >
        Delete
      </button>
    </div>
  );
};
