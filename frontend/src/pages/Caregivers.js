import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Caregivers() {

  const [caregivers, setCaregivers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCaregivers();
  }, []);

  const fetchCaregivers = async () => {
    try {
      const res = await API.get("/caregivers");
      setCaregivers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Caregivers</h2>

      {caregivers.map((cg) => (
        <div
          className="card p-3 mb-3"
          key={cg._id}
        >
          <h4>{cg.qualification}</h4>
          <p>Experience: {cg.experience}</p>
          <p>Area: {cg.serviceArea}</p>
          <p>Rating: {cg.rating}</p>

          <button
            className="btn btn-success"
            onClick={() =>
              navigate("/booking")
            }
          >
            Book
          </button>
        </div>
      ))}
    </div>
  );
}

export default Caregivers;