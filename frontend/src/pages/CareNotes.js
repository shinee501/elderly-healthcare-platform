import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function CareNotes() {

  const [note, setNote] =
    useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await API.post(
          "/carenotes",
          {
            note
          }
        );

        toast.success(
          "Care Note Added"
        );

        setNote("");

      } catch (error) {

        toast.error(
          "Failed"
        );

      }
    };

  return (
    <div className="container mt-4">

      <h2>
        Add Care Notes
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <textarea
          className="form-control mb-3"
          rows="5"
          value={note}
          onChange={(e) =>
            setNote(
              e.target.value
            )
          }
          placeholder="Enter care notes..."
        />

        <button
          type="submit"
          className="btn btn-primary"
        >
          Save Note
        </button>

      </form>

    </div>
  );
}

export default CareNotes;