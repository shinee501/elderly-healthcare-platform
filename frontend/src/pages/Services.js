import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Services() {

  const [services, setServices] =
    useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {

    try {

      const res =
        await API.get(
          "/services"
        );

      setServices(
        res.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    navigate("/");
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-4">

        <h2>
          Elderly Care Services
        </h2>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <div className="row">

        {services.map(
          (service) => (

            <div
              className="col-md-6 mb-3"
              key={service._id}
            >

              <div className="card shadow p-3">

                <h4>
                  {service.serviceName}
                </h4>

                <p>
                  {service.description}
                </p>

                <p>
                  Duration:
                  {" "}
                  {service.duration}
                </p>

                <p>
                  Price:
                  {" "}
                  ₹{service.price}
                </p>

                <p>
                  Qualification:
                  {" "}
                  {service.qualification}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigate(
                      "/caregivers"
                    )
                  }
                >
                  View Caregivers
                </button>

              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default Services;