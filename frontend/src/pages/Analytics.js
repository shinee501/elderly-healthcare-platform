import { useEffect, useState } from "react";
import API from "../services/api";

function Analytics() {

  const [data, setData] =
    useState({});

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics =
    async () => {

      try {

        const res =
          await API.get(
            "/analytics"
          );

        setData(
          res.data
        );

      } catch (error) {

        console.log(error);

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Analytics Report
      </h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h3>
              {data.totalUsers || 0}
            </h3>
            <p>
              Total Users
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h3>
              {data.totalCaregivers || 0}
            </h3>
            <p>
              Total Caregivers
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h3>
              {data.totalBookings || 0}
            </h3>
            <p>
              Total Bookings
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h3>
              {data.totalComplaints || 0}
            </h3>
            <p>
              Complaints
            </p>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow">
            <h3>
              ₹{data.totalRevenue || 0}
            </h3>
            <p>
              Revenue
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Analytics;