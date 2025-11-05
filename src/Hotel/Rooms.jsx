import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHotels, fetchRooms } from "../redux/authSlice";
import { useParams, useNavigate } from "react-router-dom";
import "css/Rooms.css";
import Header from "../Components/Header.jsx";

function Rooms() {
  const { hotelId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hotels, loading, error } = useSelector((state) => state.auth);
  const [hotelRooms, setHotelRooms] = useState([]);
  const [mainImageIndex, setMainImageIndex] = useState({});

  const NGROK_URL = "https://f3902a6b0bee.ngrok-free.app";

  useEffect(() => {
    dispatch(fetchHotels());
  }, [dispatch]);

  useEffect(() => {
    if (hotels.length > 0) {
      const hotel = hotels.find((h) => h.id === parseInt(hotelId));
      if (hotel && hotel.rooms && hotel.rooms.length > 0) {
        setHotelRooms([]);
        Promise.all(
          hotel.rooms.map((room) =>
            dispatch(fetchRooms(room.id))
              .unwrap()
              .catch((err) => {
                console.error("Error fetching room:", err);
                return null;
              })
          )
        ).then((roomsData) => {
          const validRooms = roomsData.filter((r) => r !== null);
          setHotelRooms(validRooms);
        });
      }
    }
  }, [hotels, dispatch, hotelId]);

  if (loading) return <p className="text-center mt-5">Loading hotel details...</p>;
  if (error) return <p className="text-center mt-5">Error: {error}</p>;

  const hotel = hotels.find((h) => h.id === parseInt(hotelId));
  if (!hotel) return <p className="text-center mt-5">Hotel not found.</p>;

  const handleThumbnailClick = (roomId, index) => {
    setMainImageIndex((prev) => ({ ...prev, [roomId]: index }));
  };

  const getAmenityIcon = (amenity) => {
    const icons = {
      wifi: "fa-wifi",
      ac: "fa-snowflake",
      tv: "fa-tv",
      breakfast_included: "fa-utensils",
      parking: "fa-car",
      pool: "fa-swimming-pool",
      gym: "fa-dumbbell",
      default: "fa-circle",
    };
    return icons[amenity.toLowerCase().replace(/\s+/g, "_")] || icons.default;
  };

  const parseRoomAmenities = (amenities) => {
    if (!amenities) return [];
    let parsed = [];
    try {
      const obj = JSON.parse(amenities);
      if (Array.isArray(obj)) parsed = obj;
      else if (typeof obj === "object") parsed = Object.keys(obj).filter((key) => obj[key]);
      else if (typeof obj === "string") parsed = obj.split(",").map((a) => a.trim());
    } catch {
      parsed = amenities.replace(/"/g, "").split(",").map((a) => a.trim());
    }
    return parsed;
  };

  let hotelAmenities = [];
  try {
    hotelAmenities = JSON.parse(hotel.amenities || "[]");
  } catch {
    hotelAmenities = [];
  }

  const hotelImages = hotel.images?.map((img) => img.image_url) || [];

  return (
    <>
      <Header />

      {/* Hotel Overview */}
      <div className="container-fluid hotel-overview card p-4 mb-5 shadow-lg rounded" style={{ backgroundColor: "#f8f9fa" }}>
        <h1 className="hotel-name mb-3" style={{ color: "#343a40" }}>{hotel.name}</h1>
        <p className="hotel-address mb-2" style={{ color: "#6c757d" }}>
          {hotel.address}, {hotel.city}, {hotel.state}, {hotel.zip_code}
        </p>

        {hotelImages.length > 0 && (
          <div className="hotel-images mb-3 d-flex justify-content-center">
            <img
              className="main-image rounded shadow"
              src={`${NGROK_URL}/${hotelImages[0].replace(/\\/g, "/")}`}
              alt={hotel.name}
              style={{ maxWidth: "800px", height: "400px", objectFit: "cover" }}
            />
          </div>
        )}
        <p style={{ color: "#495057" }}>{hotel.description}</p>
        <p style={{ color: "#495057" }}>Total Rooms: {hotel.total_rooms}</p>

        {hotelAmenities.length > 0 && (
          <div className="hotel-amenities mt-3 d-flex flex-wrap gap-2">
            {hotelAmenities.map((amenity, idx) => (
              <span key={idx} className="badge bg-primary">
                <i className={`fas ${getAmenityIcon(amenity)} me-1`}></i>
                {amenity}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Rooms */}
      <div className="container rooms-container">
        {hotelRooms.length > 0 ? (
          <div className="row g-4">
            {hotelRooms.map((room) => {
              const roomAmenities = parseRoomAmenities(room.amenities);
              const roomImages = room.roomImages?.map((img) => img.image_url) || [];
              const mainImgIndex = mainImageIndex[room.id] || 0;
              const mainImage =
                roomImages.length > 0
                  ? `${NGROK_URL}/${roomImages[mainImgIndex].replace(/\\/g, "/")}`
                  : "https://via.placeholder.com/400";

              return (
                <div key={room.id} className="col-md-6 col-lg-4">
                  <div className="room-card card shadow-sm rounded d-flex flex-column">
                    <div className="position-relative">
                      <img
                        src={mainImage}
                        alt={`Room ${room.room_number}`}
                        className="room-img rounded-top"
                        style={{ width: "100%", height: "250px", objectFit: "cover" }}
                      />
                    </div>

                    <div className="p-3 bg-light rounded-bottom d-flex flex-column">
                      <h5 className="mb-2">
                        Room {room.room_number} ({room.type || "Standard"})
                      </h5>
                      <p className="mb-2" style={{ fontWeight: "500" }}>
                        Price per night: <span style={{ color: "#dc3545" }}>₹{room.price_per_night}</span>
                      </p>

                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {roomAmenities.length > 0 ? (
                          roomAmenities.map((amenity, i) => (
                            <span key={i} className="badge bg-info text-dark">
                              <i className={`fas ${getAmenityIcon(amenity)} me-1`}></i>
                              {amenity.replace(/_/g, " ")}
                            </span>
                          ))
                        ) : (
                          <span className="text-muted">No amenities listed</span>
                        )}
                      </div>

                      {/* Button at the bottom */}
                      <div className="mt-3 d-flex justify-content-center">
                        <button
                          className="btn-book-now"
                          onClick={() =>
                            navigate(`/booking/${room.id}`, { state: { hotel, room } })
                          }
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center mt-5">No rooms available for this hotel</p>
        )}
      </div>
    </>
  );
}

export default Rooms;
