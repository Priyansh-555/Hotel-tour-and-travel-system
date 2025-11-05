// src/Pages/Booking.jsx
import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header.jsx";
import "css/Booking.css";

function Booking() {
  const { roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { hotel, room } = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pan: "",
    checkIn: "",
    checkOut: "",
    roomsNeeded: 1,
    guests: 1,
  });

  // Store each guest’s info dynamically
  const [guestDetails, setGuestDetails] = useState([
    { fullName: "", age: "", gender: "" },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Adjust guest inputs dynamically when guest count changes
    if (name === "guests") {
      const count = parseInt(value);
      if (count > guestDetails.length) {
        // Add new guest fields
        setGuestDetails([
          ...guestDetails,
          ...Array(count - guestDetails.length).fill({
            fullName: "",
            age: "",
            gender: "",
          }),
        ]);
      } else {
        // Reduce guest fields
        setGuestDetails(guestDetails.slice(0, count));
      }
    }
  };

  const handleGuestChange = (index, field, value) => {
    const updatedGuests = [...guestDetails];
    updatedGuests[index][field] = value;
    setGuestDetails(updatedGuests);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingData = {
      hotelName: hotel?.name,
      roomNumber: room?.room_number,
      roomType: room?.type,
      price: room?.price_per_night,
      mainGuest: {
        name: formData.name,
        email: formData.email,
        pan: formData.pan,
      },
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      roomsNeeded: formData.roomsNeeded,
      totalGuests: formData.guests,
      guestDetails,
    };

    console.log("Booking Data:", bookingData);

    alert(`Booking confirmed for ${formData.name} at ${hotel?.name}!`);
    navigate("/");
  };

  if (!hotel || !room)
    return (
      <p className="text-center mt-5">
        Room details not found. Please go back and select a room.
      </p>
    );

  return (
    <>
      <Header />

      <br/>
      <div className="container booking-page card p-4 mt-4 mb-5">
        <h2 className="mb-3 text-center">Booking Details</h2>

        {/* Room Summary */}
        <div className="room-summary mb-4">
          <h4>{hotel.name}</h4>
          <p>
            Room {room.room_number} ({room.type}) — ₹{room.price_per_night}/night
          </p>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="row">
            {/* Main Guest Info */}
            <div className="col-md-6 mb-3">
              <label>Full Name (Main Guest)</label>
              <input
                type="text"
                name="name"
                className="form-control"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>PAN Card Number</label>
              <input
                type="text"
                name="pan"
                className="form-control"
                required
                maxLength="10"
                value={formData.pan}
                onChange={handleChange}
              />
            </div>

            {/* Dates */}
            <div className="col-md-6 mb-3">
              <label>Check-in Date</label>
              <input
                type="date"
                name="checkIn"
                className="form-control"
                required
                value={formData.checkIn}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Check-out Date</label>
              <input
                type="date"
                name="checkOut"
                className="form-control"
                required
                value={formData.checkOut}
                onChange={handleChange}
              />
            </div>

            {/* Rooms and Guests */}
            <div className="col-md-6 mb-3">
              <label>Number of Rooms Needed</label>
              <input
                type="number"
                name="roomsNeeded"
                className="form-control"
                min="1"
                max="10"
                value={formData.roomsNeeded}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Total Guests</label>
              <input
                type="number"
                name="guests"
                className="form-control"
                min="1"
                max="10"
                value={formData.guests}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Dynamic Guest Details */}
          <h5 className="mt-4 mb-2">Guest Details</h5>
          {guestDetails.map((guest, index) => (
            <div key={index} className="guest-details card p-3 mb-3">
              <h6>Guest {index + 1}</h6>
              <div className="row">
                <div className="col-md-4 mb-2">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={guest.fullName}
                    onChange={(e) =>
                      handleGuestChange(index, "fullName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col-md-4 mb-2">
                  <label>Age</label>
                  <input
                    type="number"
                    className="form-control"
                    value={guest.age}
                    onChange={(e) =>
                      handleGuestChange(index, "age", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col-md-4 mb-2">
                  <label>Gender</label>
                  <select
                    className="form-select"
                    value={guest.gender}
                    onChange={(e) =>
                      handleGuestChange(index, "gender", e.target.value)
                    }
                    required
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          <button type="submit" className="btn btn-primary mt-3 w-100">
            Confirm Booking
          </button>
        </form>
      </div>
    </>
  );
}

export default Booking;
