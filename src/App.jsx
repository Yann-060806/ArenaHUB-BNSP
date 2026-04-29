import { Routes, Route } from "react-router-dom";
import "./index.css";
import DashboardLayout from "./pages/DashboardLayout/DashboardLayout.jsx";

// import AdminRoute from "./components/AdminRoute/AdminRoute.jsx";
import PublicRoute from "./components/PublicRoute/PublicRoute.jsx";
import DashboardAdmin from "./pages/DashboardAdmin/DashboardAdmin.jsx";
import LapanganAdmin from "./pages/LapanganAdmin/LapanganAdmin.jsx";
import BookingAdmin from "./pages/BookingAdmin/BookingAdmin.jsx";
import LandingPage from "./pages/LandingPage/LandingPage.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import LapanganUser from "./pages/LapanganUser/LapanganUser.jsx";
import BookingUser from "./pages/BookingUser/BookingUser.jsx";
import AddLapangan from "./pages/LapanganAdmin/AddLapangan.jsx";
import EditLapangan from "./pages/LapanganAdmin/EditLapangan.jsx";
import Users from "./pages/Users/Users.jsx";
import AddUsers from "./pages/Users/AddUsers.jsx";
import EditUsers from "./pages/Users/EditUsers.jsx";
import AfterBooking from "./pages/AfterBooking/AfterBooking.jsx";
import HistoryAdmin from "./pages/HistoryAdmin/HistoryAdmin.jsx";
import HistoryUser from "./pages/HistoryUser/HistoryUser.jsx";
import Home from "./pages/Home/Home.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

import PaymentFinish from "./pages/PaymentFinish/PaymentFinish.jsx";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicRoute>
            <LandingPage />
          </PublicRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/lapangan" element={<LapanganUser />} />
      <Route path="/booking/:lapanganId" element={<BookingUser />} />
      <Route path="/booking/saya" element={<AfterBooking />} />
      <Route path="/booking/history/user" element={<HistoryUser />} />
      <Route path="/payment-finish" element={<PaymentFinish />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardAdmin />} />
        <Route path="/dashboard/booking" element={<BookingAdmin />} />
        <Route path="/dashboard/lapangan" element={<LapanganAdmin />} />
        <Route path="/dashboard/lapangan/add" element={<AddLapangan />} />
        <Route path="/dashboard/lapangan/ubah/:id" element={<EditLapangan />} />
        <Route path="/dashboard/users" element={<Users />} />
        <Route path="/dashboard/users/add" element={<AddUsers />} />
        <Route path="/dashboard/users/ubah/:id" element={<EditUsers />} />
        <Route path="/dashboard/history/admin" element={<HistoryAdmin />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
