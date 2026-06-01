import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function Complaint() {

  const [complaint,
    setComplaint] =
    useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await API.post(
          "/complaints",
          {
            complaint
          }
        );

        toast.success(
          "Complaint Submitted"
        );

        setComplaint("");

      } catch {

        toast.error(
          "Submission Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Raise Complaint
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <textarea
          className="form-control mb-3"
          rows="5"
          value={complaint}
          onChange={(e) =>
            setComplaint(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-danger"
          type="submit"
        >
          Submit
        </button>

      </form>

    </div>
  );
}

export default Complaint;