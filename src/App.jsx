import { BrowserRouter, Routes, Route } from "react-router-dom";
import LogIn from "pages/Login.jsx";
import SignUp from "pages/SignUp.jsx";
import HomePage from "pages/Homepage.jsx";
import Treks from "pages/Treks.jsx";


// Admin Routes
import Dashboard from "./Admin/Dashboard.jsx";
import Booking from "./Admin/Bookings.jsx";
import HotelManagement from "./Admin/HotelManagement.jsx";
import Payments from "./Admin/Payments.jsx";
import Settings from "./Admin/Settings.jsx";
import Support from "./Admin/Support.jsx";
import Tour from "./Admin/Tour.jsx";
import User from "./Admin/User.jsx";
import AdminHome from "./Admin/AdminHome.jsx";


// Hotel Routes
import HotelDashboard from "./Hotel/HotelDashboard.jsx";
import Hotels from "./Hotel/Hotels.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/treks" element={<Treks/>} />


        {/* Admin pages with nested routes */}
        <Route path="/admin" element={<Dashboard />}>
          <Route index element={<AdminHome />} />
          Admin home <Route path="booking" element={<Booking />} />
          <Route path="hotelmanagement" element={<HotelManagement />} />
          <Route path="payments" element={<Payments />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
          <Route path="tour" element={<Tour />} />
          <Route path="user" element={<User />} />
        </Route>


        {/* Hotel pages with nested routes */}
        <Route path="/Hotels" element={<HotelDashboard/>}>
        <Route index element={<Hotels/>} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
export default App;