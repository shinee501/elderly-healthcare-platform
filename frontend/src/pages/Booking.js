import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function Booking() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    bookingDate: "",
    status: "Pending"
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/bookings",
        formData
      );

      toast.success(
        "Booking Created Successfully"
      );

      navigate(
        "/payment"
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Booking Failed"
      );

    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="mb-4">
          Book Elderly Care Service
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Booking Date
            </label>

            <input
              type="date"
              name="bookingDate"
              value={formData.bookingDate}
              onChange={handleChange}
              className="form-control"
              required
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Booking Status
            </label>

            <input
              type="text"
              value="Pending"
              className="form-control"
              disabled
            />

          </div>

          <button
            type="submit"
            className="btn btn-success"
          >
            Confirm Booking
          </button>

        </form>

      </div>

    </div>
  );
}

export default Booking;