import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function VerifyCaregivers() {

  const [caregivers, setCaregivers] =
    useState([]);

  useEffect(() => {
    fetchCaregivers();
  }, []);

  const fetchCaregivers =
    async () => {

      const res =
        await API.get(
          "/caregivers"
        );

      setCaregivers(
        res.data
      );
    };

  const verifyCaregiver =
    async (id) => {

      try {

        await API.put(
          `/caregivers/verify/${id}`
        );

        toast.success(
          "Caregiver Verified"
        );

        fetchCaregivers();

      } catch (error) {

        toast.error(
          "Verification Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Verify Caregivers
      </h2>

      <table className="table">

        <thead>
          <tr>
            <th>Qualification</th>
            <th>Experience</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {caregivers.map(
            (caregiver) => (
              <tr
                key={caregiver._id}
              >

                <td>
                  {caregiver.qualification}
                </td>

                <td>
                  {caregiver.experience}
                </td>

                <td>
                  {caregiver.verified
                    ? "Verified"
                    : "Pending"}
                </td>

                <td>

                  {!caregiver.verified && (
                    <button
                      className="btn btn-success"
                      onClick={() =>
                        verifyCaregiver(
                          caregiver._id
                        )
                      }
                    >
                      Verify
                    </button>
                  )}

                </td>

              </tr>
            )
          )}

        </tbody>

      </table>

    </div>
  );
}

export default VerifyCaregivers;