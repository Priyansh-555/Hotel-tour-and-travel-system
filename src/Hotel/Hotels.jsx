// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import "css/Hotels.css";
// import Header from "../Components/Header.jsx";
// import { fetchHotels } from "../redux/authSlice";
// import { useNavigate } from "react-router-dom";

// function Hotels() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { hotels, loading, error } = useSelector((state) => state.auth);

//   const [search, setSearch] = useState("");
//   const [query, setQuery] = useState("");
//   const [checkInDate, setCheckInDate] = useState(new Date());
//   const [checkOutDate, setCheckOutDate] = useState(new Date());
//   const [cityFilter, setCityFilter] = useState("");
//   const [priceFilter, setPriceFilter] = useState(0);
//   const [amenityFilter, setAmenityFilter] = useState([]);

//   const NGROK_URL = "https://8ec7eec7934f.ngrok-free.app"; // ✅ backend base URL

//   useEffect(() => {
//     dispatch(fetchHotels());
//   }, [dispatch]);

//   const handleAmenityChange = (amenity) => {
//     setAmenityFilter((prev) =>
//       prev.includes(amenity)
//         ? prev.filter((a) => a !== amenity)
//         : [...prev, amenity]
//     );
//   };

//   const filteredHotels = hotels.filter((hotel) => {
//     const matchesSearch =
//       hotel.name?.toLowerCase().includes(query.toLowerCase()) ||
//       hotel.city?.toLowerCase().includes(query.toLowerCase());

//     const matchesCity =
//       !cityFilter || hotel.city?.toLowerCase() === cityFilter.toLowerCase();

//     const roomPrices = hotel.rooms?.map((r) => r.price_per_night) || [];
//     const minPrice = roomPrices.length > 0 ? Math.min(...roomPrices) : 0;

//     const matchesPrice = !priceFilter || minPrice <= priceFilter;

//     let amenities = [];
//     try {
//       amenities = hotel.amenities ? JSON.parse(hotel.amenities) : [];
//     } catch {
//       amenities = [];
//     }

//     const matchesAmenity =
//       amenityFilter.length === 0 ||
//       amenityFilter.every((af) =>
//         amenities.some((a) => a.toLowerCase() === af.toLowerCase())
//       );

//     return matchesSearch && matchesCity && matchesPrice && matchesAmenity;
//   });

//   const getAmenityIcon = (amenity) => {
//     const lower = amenity.toLowerCase();
//     if (lower.includes("wifi")) return "fa-wifi";
//     if (lower.includes("breakfast")) return "fa-utensils";
//     if (lower.includes("restaurant")) return "fa-utensils";
//     if (lower.includes("pool")) return "fa-swimming-pool";
//     if (lower.includes("parking")) return "fa-parking";
//     if (lower.includes("bar")) return "fa-glass-martini";
//     if (lower.includes("spa")) return "fa-spa";
//     if (lower.includes("mountain") || lower.includes("view")) return "fa-mountain";
//     if (lower.includes("trek") || lower.includes("hiking")) return "fa-person-hiking";
//     if (lower.includes("fire")) return "fa-fire";
//     if (lower.includes("beach")) return "fa-umbrella-beach";
//     if (lower.includes("room service")) return "fa-bell-concierge";
//     return "fa-star";
//   };

//   return (
//     <>
//       <Header />
//       <div className="hotels-page">
//         {/* Sidebar Filters */}
//         <div className="sidebar-box">
//           <h4>Filters</h4>

//           <label className="mt-3">City</label>
//           <select
//             className="form-select"
//             value={cityFilter}
//             onChange={(e) => setCityFilter(e.target.value)}
//           >
//             <option value="">All</option>
//             <option value="Shimla">Shimla</option>
//             <option value="Manali">Manali</option>
//             <option value="Goa">Goa</option>
//             <option value="Namche Bazaar">Namche Bazaar</option>
//           </select>

//           <label className="mt-3">Max Price: ₹{priceFilter}</label>
//           <input
//             type="range"
//             min={500}
//             max={6000}
//             step={500}
//             value={priceFilter}
//             onChange={(e) => setPriceFilter(Number(e.target.value))}
//             className="form-range mt-1"
//           />

//           <label className="mt-3">Amenities</label>
//           <div className="amenities-checkboxes">
//             {[
//               "Free WiFi",
//               "Parking",
//               "Restaurant",
//               "Breakfast Included",
//               "Swimming Pool",
//             ].map((amenity) => (
//               <div className="form-check" key={amenity}>
//                 <input
//                   type="checkbox"
//                   id={amenity}
//                   className="form-check-input"
//                   checked={amenityFilter.includes(amenity)}
//                   onChange={() => handleAmenityChange(amenity)}
//                 />
//                 <label htmlFor={amenity} className="form-check-label">
//                   {amenity}
//                 </label>
//               </div>
//             ))}
//           </div>

//           <button
//             className="hotels-search-btn mt-3"
//             onClick={() => {
//               setCityFilter("");
//               setPriceFilter(0);
//               setAmenityFilter([]);
//             }}
//           >
//             Clear All
//           </button>
//         </div>

//         {/* Main Content */}
//         <div className="hotels-main">
//           <div className="hotels-top-bar mt-5">
//             <div className="date-picker-container">
//               <DatePicker
//                 selected={checkInDate}
//                 onChange={(date) => setCheckInDate(date)}
//                 selectsStart
//                 startDate={checkInDate}
//                 endDate={checkOutDate}
//                 dateFormat="EEE, dd MMM"
//                 className="hotels-date-input-enhanced"
//               />
//               <span className="arrow"> – </span>
//               <DatePicker
//                 selected={checkOutDate}
//                 onChange={(date) => setCheckOutDate(date)}
//                 selectsEnd
//                 startDate={checkInDate}
//                 endDate={checkOutDate}
//                 minDate={checkInDate}
//                 dateFormat="EEE, dd MMM"
//                 className="hotels-date-input-enhanced"
//               />
//             </div>
//             <button
//               onClick={() => setQuery(search)}
//               className="hotels-search-btn hotels-btn-enhanced"
//             >
//               Search
//             </button>
//           </div>

//           <div className="hotels-container">
//             {loading ? (
//               <p>Loading hotels...</p>
//             ) : error ? (
//               <p className="text-danger">{error}</p>
//             ) : filteredHotels.length > 0 ? (
//               filteredHotels.map((hotel) => {
//                 let amenities = [];
//                 try {
//                   amenities = hotel.amenities ? JSON.parse(hotel.amenities) : [];
//                 } catch {
//                   amenities = [];
//                 }

//                 // ✅ Corrected image rendering logic
//                 let firstImage = "https://via.placeholder.com/400";
//                 if (Array.isArray(hotel.images) && hotel.images.length > 0) {
//                   const imagePath = hotel.images[0].image_url || hotel.images[0];
//                   firstImage = `${NGROK_URL}/${imagePath.replace(/^\/+/, "")}`;
//                 }

//                 return (
//                   <div key={hotel.id} className="hotel-card">
//                     <div className="hotel-img-box">
//                       <img
//                         src={firstImage}
//                         alt={hotel.name}
//                         className="hotel-img"
//                         onError={(e) => {
//                           e.target.src = "https://via.placeholder.com/400";
//                         }}
//                       />
//                     </div>

//                     <div className="hotel-info">
//                       <h3>{hotel.name}</h3>
//                       <p>{hotel.description}</p>
//                       <p>
//                         City: {hotel.city}, {hotel.state}
//                       </p>
//                       <p>Total Rooms: {hotel.total_rooms}</p>

//                       <div className="d-flex flex-wrap mt-2">
//                         {amenities.length > 0 ? (
//                           amenities.map((amenity, i) => (
//                             <p className="m-2" key={i}>
//                               <i className={`fas ${getAmenityIcon(amenity)} me-1`}></i>
//                               <span>{amenity}</span>
//                             </p>
//                           ))
//                         ) : (
//                           <p>No amenities listed</p>
//                         )}
//                       </div>

//                       <div className="details-btn d-flex mt-3">
//                         <button
//                           className="hotels-view-details-btn"
//                           onClick={() => navigate(`/rooms/${hotel.id}`)}
//                         >
//                           View Details
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             ) : (
//               <p className="text-center mt-5">No hotels match your filters</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Hotels;




import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "css/Hotels.css";
import Header from "../Components/Header.jsx";
import { fetchHotels } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Hotels() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hotels, loading, error } = useSelector((state) => state.auth);

  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date());
  const [cityFilter, setCityFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState(0);
  const [amenityFilter, setAmenityFilter] = useState([]);

  const NGROK_URL = "https://f3902a6b0bee.ngrok-free.app"; // ✅ backend base URL

  useEffect(() => {
    dispatch(fetchHotels());
  }, [dispatch]);

  const handleAmenityChange = (amenity) => {
    setAmenityFilter((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch =
      hotel.name?.toLowerCase().includes(query.toLowerCase()) ||
      hotel.city?.toLowerCase().includes(query.toLowerCase());

    const matchesCity =
      !cityFilter || hotel.city?.toLowerCase() === cityFilter.toLowerCase();

    const roomPrices = hotel.rooms?.map((r) => r.price_per_night) || [];
    const minPrice = roomPrices.length > 0 ? Math.min(...roomPrices) : 0;

    const matchesPrice = !priceFilter || minPrice <= priceFilter;

    let amenities = [];
    try {
      amenities = hotel.amenities ? JSON.parse(hotel.amenities) : [];
    } catch {
      amenities = [];
    }

    const matchesAmenity =
      amenityFilter.length === 0 ||
      amenityFilter.every((af) =>
        amenities.some((a) => a.toLowerCase() === af.toLowerCase())
      );

    return matchesSearch && matchesCity && matchesPrice && matchesAmenity;
  });

  const getAmenityIcon = (amenity) => {
    const lower = amenity.toLowerCase();
    if (lower.includes("wifi")) return "fa-wifi";
    if (lower.includes("breakfast")) return "fa-utensils";
    if (lower.includes("restaurant")) return "fa-utensils";
    if (lower.includes("pool")) return "fa-swimming-pool";
    if (lower.includes("parking")) return "fa-parking";
    if (lower.includes("bar")) return "fa-glass-martini";
    if (lower.includes("spa")) return "fa-spa";
    if (lower.includes("mountain") || lower.includes("view")) return "fa-mountain";
    if (lower.includes("trek") || lower.includes("hiking")) return "fa-person-hiking";
    if (lower.includes("fire")) return "fa-fire";
    if (lower.includes("beach")) return "fa-umbrella-beach";
    if (lower.includes("room service")) return "fa-bell-concierge";
    return "fa-star";
  };

  return (
    <>
      <Header />
      <div className="hotels-page">
        {/* Sidebar Filters */}
        <div className="sidebar-box">
          <h4>Filters</h4>

          <label className="mt-3">City</label>
          <select
            className="form-select"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="Shimla">Shimla</option>
            <option value="Manali">Manali</option>
            <option value="Goa">Goa</option>
            <option value="Namche Bazaar">Namche Bazaar</option>
          </select>

          <label className="mt-3">Max Price: ₹{priceFilter}</label>
          <input
            type="range"
            min={500}
            max={6000}
            step={500}
            value={priceFilter}
            onChange={(e) => setPriceFilter(Number(e.target.value))}
            className="form-range mt-1"
          />

          <label className="mt-3">Amenities</label>
          <div className="amenities-checkboxes">
            {[
              "Free WiFi",
              "Parking",
              "Restaurant",
              "Breakfast Included",
              "Swimming Pool",
            ].map((amenity) => (
              <div className="form-check" key={amenity}>
                <input
                  type="checkbox"
                  id={amenity}
                  className="form-check-input"
                  checked={amenityFilter.includes(amenity)}
                  onChange={() => handleAmenityChange(amenity)}
                />
                <label htmlFor={amenity} className="form-check-label">
                  {amenity}
                </label>
              </div>
            ))}
          </div>

          <button
            className="hotels-search-btn mt-3"
            onClick={() => {
              setCityFilter("");
              setPriceFilter(0);
              setAmenityFilter([]);
            }}
          >
            Clear All
          </button>
        </div>

        {/* Main Content */}
        <div className="hotels-main">
          <div className="hotels-top-bar mt-5">
            <div className="date-picker-container">
              <DatePicker
                selected={checkInDate}
                onChange={(date) => setCheckInDate(date)}
                selectsStart
                startDate={checkInDate}
                endDate={checkOutDate}
                dateFormat="EEE, dd MMM"
                className="hotels-date-input-enhanced"
              />
              <span className="arrow"> – </span>
              <DatePicker
                selected={checkOutDate}
                onChange={(date) => setCheckOutDate(date)}
                selectsEnd
                startDate={checkInDate}
                endDate={checkOutDate}
                minDate={checkInDate}
                dateFormat="EEE, dd MMM"
                className="hotels-date-input-enhanced"
              />
            </div>
            <button
              onClick={() => setQuery(search)}
              className="hotels-search-btn hotels-btn-enhanced"
            >
              Search
            </button>
          </div>

          <div className="hotels-container">
            {loading ? (
              <p>Loading hotels...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : filteredHotels.length > 0 ? (
              filteredHotels.map((hotel) => {
                let amenities = [];
                try {
                  amenities = hotel.amenities ? JSON.parse(hotel.amenities) : [];
                } catch {
                  amenities = [];
                }

                // ✅ Reliable placeholder & image fallback
                let firstImage = "https://placehold.co/400x300?text=No+Image";
                if (Array.isArray(hotel.images) && hotel.images.length > 0) {
                  const imagePath = hotel.images[0].image_url || hotel.images[0];
                  firstImage = `${NGROK_URL}/${imagePath.replace(/^\/+/, "")}`;
                }

                console.log("Hotel Image URL:", firstImage);

                return (
                  <div key={hotel.id} className="hotel-card">
                    <div className="hotel-img-box">
                      <img
                        src={firstImage}
                        alt={hotel.name}
                        className="hotel-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://placehold.co/400x300?text=Image+Not+Found";
                        }}
                      />
                    </div>

                    <div className="hotel-info">
                      <h3>{hotel.name}</h3>
                      <p>{hotel.description}</p>
                      <p>
                        City: {hotel.city}, {hotel.state}
                      </p>
                      <p>Total Rooms: {hotel.total_rooms}</p>

                      <div className="d-flex flex-wrap mt-2">
                        {amenities.length > 0 ? (
                          amenities.map((amenity, i) => (
                            <p className="m-2" key={i}>
                              <i
                                className={`fas ${getAmenityIcon(amenity)} me-1`}
                              ></i>
                              <span>{amenity}</span>
                            </p>
                          ))
                        ) : (
                          <p>No amenities listed</p>
                        )}
                      </div>

                      <div className="details-btn d-flex mt-3">
                        <button
                          className="hotels-view-details-btn"
                          onClick={() => navigate(`/rooms/${hotel.id}`)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center mt-5">No hotels match your filters</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Hotels;
