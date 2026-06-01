import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ManageServices() {

  const [services, setServices] =
    useState([]);

  const [formData, setFormData] =
    useState({
      serviceName: "",
      description: "",
      duration: "",
      price: "",
      qualification: ""
    });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices =
    async () => {

      const res =
        await API.get(
          "/services"
        );

      setServices(
        res.data
      );
    };

  const handleChange =
    (e) => {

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
          "/services",
          formData
        );

        toast.success(
          "Service Added"
        );

        fetchServices();

      } catch {

        toast.error(
          "Failed"
        );

      }
    };

  const deleteService =
    async (id) => {

      try {

        await API.delete(
          `/services/${id}`
        );

        toast.success(
          "Deleted"
        );

        fetchServices();

      } catch {

        toast.error(
          "Delete Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Manage Services
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <input
          className="form-control mb-2"
          placeholder="Service Name"
          name="serviceName"
          onChange={
            handleChange
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Description"
          name="description"
          onChange={
            handleChange
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Duration"
          name="duration"
          onChange={
            handleChange
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          name="price"
          onChange={
            handleChange
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Qualification"
          name="qualification"
          onChange={
            handleChange
          }
        />

        <button
          className="btn btn-success"
        >
          Add Service
        </button>

      </form>

      <hr />

      {services.map(
        (service) => (

          <div
            key={service._id}
            className="card p-3 mb-2"
          >

            <h5>
              {service.serviceName}
            </h5>

            <p>
              {service.description}
            </p>

            <button
              className="btn btn-danger"
              onClick={() =>
                deleteService(
                  service._id
                )
              }
            >
              Delete
            </button>

          </div>

        )
      )}

    </div>
  );
}

export default ManageServices;