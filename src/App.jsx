import { BrowserRouter, Routes, Route } from "react-router-dom";
import LogIn from "pages/Login.jsx";
import SignUp from "pages/SignUp.jsx";
import HomePage from "pages/Homepage.jsx";



// Admin Routes
import Dashboard from "./Admin/Dashboard.jsx";
// import Booking from "./Admin/Bookings.jsx";
import HotelManager from "./Admin/HotelManager.jsx";
import Payments from "./Admin/Payments.jsx";
import Settings from "./Admin/Settings.jsx";
import Support from "./Admin/Support.jsx";
import Tour from "./Admin/Tour.jsx";
import User from "./Admin/User.jsx";
import AdminHome from "./Admin/AdminHome.jsx";


// treks route 
import Treks from "./Treks/Treks.jsx";
import TrekDetails from "./Treks/TrekDetails.jsx"


// Hotel Route
// import HotelDashboard from "./Hotel/HotelDashboard.jsx";
import  Hotels from "./Hotel/Hotels.jsx";
import Rooms from "./Hotel/Rooms.jsx";

// Booking Routes
import Booking from "./Booking/Booking.jsx"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/treks" element={<Treks/>} />
        <Route path="/trek-details/:id" element={<TrekDetails />} />
        <Route path="/hotels" element={<Hotels/>} />
        <Route path="/rooms/:hotelId" element={<Rooms />} />
        <Route path="/booking/:roomId" element={<Booking />} />

        {/* Admin pages with nested routes */}
        <Route path="/admin" element={<Dashboard />}>
          <Route index element={<AdminHome />} />
          Admin home <Route path="booking" element={<Booking />} />
          <Route path="hotelmanagement" element={<HotelManager />} />
          <Route path="payments" element={<Payments />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
          <Route path="tour" element={<Tour />} />
          <Route path="user" element={<User />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
export default App;