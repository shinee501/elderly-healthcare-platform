import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ManageComplaints() {

  const [complaints,
    setComplaints] =
    useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints =
    async () => {

      const res =
        await API.get(
          "/complaints"
        );

      setComplaints(
        res.data
      );
    };

  const resolveComplaint =
    async (id) => {

      try {

        await API.put(
          `/complaints/${id}`
        );

        toast.success(
          "Resolved"
        );

        fetchComplaints();

      } catch {

        toast.error(
          "Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Manage Complaints
      </h2>

      <table className="table">

        <thead>
          <tr>
            <th>Complaint</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {complaints.map(
            (item) => (

              <tr key={item._id}>

                <td>
                  {item.complaint}
                </td>

                <td>
                  {item.status}
                </td>

                <td>

                  {item.status !==
                  "Resolved" && (

                    <button
                      className="btn btn-success"
                      onClick={() =>
                        resolveComplaint(
                          item._id
                        )
                      }
                    >
                      Resolve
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

export default ManageComplaints;