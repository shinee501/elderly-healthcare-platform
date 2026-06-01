import { useEffect, useState } from "react";
import API from "../services/api";

function Earnings() {

  const [data, setData] =
    useState({
      totalBookings: 0,
      totalEarnings: 0
    });

  useEffect(() => {
    fetchEarnings();
  }, []);

  const fetchEarnings =
    async () => {

      try {

        const res =
          await API.get(
            "/earnings"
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
        Earnings Dashboard
      </h2>

      <div className="row">

        <div className="col-md-6">

          <div className="card p-4 shadow">

            <h3>
              {data.totalBookings}
            </h3>

            <p>
              Completed Services
            </p>

          </div>

        </div>

        <div className="col-md-6">

          <div className="card p-4 shadow">

            <h3>
              ₹
              {data.totalEarnings}
            </h3>

            <p>
              Total Earnings
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Earnings;