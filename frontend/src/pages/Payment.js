import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Payment() {

  const navigate = useNavigate();

  const handlePayment = () => {

    toast.success(
      "Payment Successful"
    );

    navigate(
      "/booking-history"
    );
  };

  return (
    <div className="container mt-5">

      <div className="card p-4 shadow">

        <h2>
          Payment
        </h2>

        <p>
          Service Amount:
          <strong> ₹500 </strong>
        </p>

        <button
          className="btn btn-success"
          onClick={handlePayment}
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}

export default Payment;