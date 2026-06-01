import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function AdminDashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCaregivers: 0,
    totalBookings: 0,
    totalComplaints: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {

    try {

      const res =
        await API.get(
          "/analytics"
        );

      setStats(res.data);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to load analytics"
      );

    }
  };

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    toast.success(
      "Logged Out"
    );

    navigate("/");
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Admin Dashboard
        </h2>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <div className="mb-4">

        <button
          className="btn btn-primary me-2"
          onClick={() =>
            navigate(
              "/manage-services"
            )
          }
        >
          Manage Services
        </button>

        <button
          className="btn btn-warning me-2"
          onClick={() =>
            navigate(
              "/manage-complaints"
            )
          }
        >
          Manage Complaints
        </button>

        <button
          className="btn btn-dark"
          onClick={() =>
            navigate(
              "/analytics"
            )
          }
        >
          Analytics
        </button>

      </div>

      <div className="row">

        <div className="col-md-4 mb-3">

          <div className="card shadow p-3">

            <h3>
              {stats.totalUsers}
            </h3>

            <p>
              Total Users
            </p>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card shadow p-3">

            <h3>
              {stats.totalCaregivers}
            </h3>

            <p>
              Total Caregivers
            </p>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card shadow p-3">

            <h3>
              {stats.totalBookings}
            </h3>

            <p>
              Total Bookings
            </p>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card shadow p-3">

            <h3>
              {stats.totalComplaints}
            </h3>

            <p>
              Total Complaints
            </p>

          </div>

        </div>

        <div className="col-md-4 mb-3">

          <div className="card shadow p-3">

            <h3>
              ₹{stats.totalRevenue}
            </h3>

            <p>
              Total Revenue
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;