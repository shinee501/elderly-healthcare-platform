import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function CaregiverDashboard() {

  const navigate = useNavigate();

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings =
    async () => {

      try {

        const res =
          await API.get(
            "/bookings"
          );

        setBookings(
          res.data
        );

      } catch (error) {

        console.log(error);

      }
    };

  const updateStatus =
    async (id, status) => {

      try {

        await API.put(
          `/bookings/${id}`,
          {
            status
          }
        );

        toast.success(
          "Booking Status Updated"
        );

        fetchBookings();

      } catch (error) {

        console.log(error);

        toast.error(
          "Update Failed"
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
          Caregiver Dashboard
        </h2>

        <div>

          <button
            className="btn btn-primary me-2"
            onClick={() =>
              navigate(
                "/care-notes"
              )
            }
          >
            Add Care Notes
          </button>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Logout
          </button>

          <button
  className="btn btn-warning me-2"
  onClick={() =>
    navigate(
      "/earnings"
    )
  }
>
  View Earnings
</button>

        </div>

      </div>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>
              Booking ID
            </th>

            <th>
              Booking Date
            </th>

            <th>
              Status
            </th>

            <th>
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {bookings.length > 0 ? (

            bookings.map(
              (booking) => (

                <tr
                  key={booking._id}
                >

                  <td>
                    {booking._id}
                  </td>

                  <td>
                    {booking.bookingDate
                      ? new Date(
                          booking.bookingDate
                        ).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>
                    {booking.status}
                  </td>

                  <td>

                    <button
                      className="btn btn-success me-2"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Accepted"
                        )
                      }
                    >
                      Accept
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        updateStatus(
                          booking._id,
                          "Rejected"
                        )
                      }
                    >
                      Reject
                    </button>

                  </td>

                </tr>

              )
            )

          ) : (

            <tr>

              <td
                colSpan="4"
                className="text-center"
              >
                No Bookings Found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default CaregiverDashboard;