import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientProfile from "./pages/PatientProfile";
import Services from "./pages/Services";
import Caregivers from "./pages/Caregivers";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import AdminDashboard from "./pages/AdminDashboard";
import VerifyCaregivers from "./pages/VerifyCaregivers";
import CareNotes from "./pages/CareNotes";
import ProtectedRoute from "./components/ProtectedRoute";
import CaregiverDashboard from "./pages/CaregiverDashboard";
import Reviews from "./pages/Reviews";
import Payment from "./pages/Payment";
import Earnings from "./pages/Earnings";
import ManageServices from "./pages/ManageServices";
import Complaint from "./pages/Complaint";
import ManageComplaints from "./pages/ManageComplaints";
import Analytics from "./pages/Analytics";
import Notifications from "./pages/Notifications";
import { Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

      <Toaster />

      <nav className="p-3 bg-light">

  <Link to="/services" className="me-3">
    Services
  </Link>

  <Link to="/patient-profile" className="me-3">
    Patient Profile
  </Link>

  <Link to="/booking-history" className="me-3">
    Booking History
  </Link>

  <Link to="/notifications" className="me-3">
    Notifications
  </Link>

  <Link to="/admin-dashboard">
    Admin Dashboard
  </Link>

</nav>
      
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/patient-profile"
          element={<PatientProfile />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/caregivers"
          element={<Caregivers />}
        />

        <Route
          path="/booking"
          element={<Booking />}
        />

        <Route
          path="/booking-history"
          element={<BookingHistory />}
        />

      

        <Route
          path="/caregiver-dashboard"
          element={
            <ProtectedRoute allowedRole="caregiver">
              <CaregiverDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verify-caregivers"
          element={
          <ProtectedRoute allowedRole="admin">
             <VerifyCaregivers />
          </ProtectedRoute>
         }
       />

       <Route
  path="/care-notes"
  element={
    <ProtectedRoute
      allowedRole="caregiver"
    >
      <CareNotes />
    </ProtectedRoute>
  }
/>

<Route
  path="/reviews"
  element={<Reviews />}
/>

<Route
  path="/payment"
  element={<Payment />}
/>

<Route
  path="/earnings"
  element={
    <ProtectedRoute
      allowedRole="caregiver"
    >
      <Earnings />
    </ProtectedRoute>
  }
/>

<Route
  path="/manage-services"
  element={
    <ProtectedRoute
      allowedRole="admin"
    >
      <ManageServices />
    </ProtectedRoute>
  }
/>

<Route
  path="/complaint"
  element={<Complaint />}
/>

<Route
  path="/manage-complaints"
  element={
    <ProtectedRoute allowedRole="admin">
      <ManageComplaints />
    </ProtectedRoute>
  }
/>

<Route
  path="/analytics"
  element={
    <ProtectedRoute
      allowedRole="admin"
    >
      <Analytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute allowedRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/notifications"
  element={<Notifications />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;