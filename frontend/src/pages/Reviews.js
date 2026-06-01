import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function Reviews() {

  const [formData, setFormData] =
    useState({
      rating: "",
      review: ""
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await API.post(
          "/reviews",
          formData
        );

        toast.success(
          "Review Submitted"
        );

        setFormData({
          rating: "",
          review: ""
        });

      } catch (error) {

        toast.error(
          "Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Rate Caregiver
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <div className="mb-3">

          <label>
            Rating
          </label>

          <select
            name="rating"
            value={
              formData.rating
            }
            onChange={
              handleChange
            }
            className="form-control"
          >
            <option value="">
              Select Rating
            </option>

            <option value="1">
              1
            </option>

            <option value="2">
              2
            </option>

            <option value="3">
              3
            </option>

            <option value="4">
              4
            </option>

            <option value="5">
              5
            </option>

          </select>

        </div>

        <div className="mb-3">

          <label>
            Review
          </label>

          <textarea
            name="review"
            value={
              formData.review
            }
            onChange={
              handleChange
            }
            className="form-control"
            rows="4"
          />

        </div>

        <button
          className="btn btn-success"
          type="submit"
        >
          Submit Review
        </button>

      </form>

    </div>
  );
}

export default Reviews;