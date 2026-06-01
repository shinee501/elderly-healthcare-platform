import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function PatientProfile() {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    medicalNeeds: "",
    address: ""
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
      const token = localStorage.getItem("token");

      await API.post(
        "/patients",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Patient Profile Created");

      setFormData({
        patientName: "",
        age: "",
        gender: "",
        medicalNeeds: "",
        address: ""
      });

    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
        "Failed to create profile"
      );
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">

        <h2 className="mb-4">
          Patient Profile
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Patient Name
            </label>

            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Age
            </label>

            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Gender
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-control"
              required
            >
              <option value="">
                Select Gender
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Medical Needs
            </label>

            <textarea
              name="medicalNeeds"
              value={formData.medicalNeeds}
              onChange={handleChange}
              className="form-control"
              rows="3"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="form-control"
              rows="3"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
          >
            Save Profile
          </button>

        </form>

      </div>
    </div>
  );
}

export default PatientProfile;