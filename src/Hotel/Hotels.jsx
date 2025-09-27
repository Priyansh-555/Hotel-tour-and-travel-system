import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "css/Hotels.css"; // import your existing CSS

function Hotels() {
    const [hotels, setHotels] = useState([]);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [checkInDate, setCheckInDate] = useState(new Date());
    const [checkOutDate, setCheckOutDate] = useState(new Date());

    useEffect(() => {
        fetch("/Hotels.json")
            .then((res) => res.json())
            .then((data) => setHotels(data))
            .catch((err) => console.error(err));
    }, []);

    const filteredHotels = hotels.filter(
        (hotel) =>
            hotel.name.toLowerCase().includes(query.toLowerCase()) ||
            hotel.city.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="hotels-container">
            <div className="hotels-top-bar">
                {/* Date Picker */}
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

                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search by name or city"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="hotels-search-input-enhanced"
                />
                <button onClick={() => setQuery(search)} className="hotels-search-btn hotels-btn-enhanced">
                    Search
                </button>
            </div>


            {/* Hotel Cards */}
            <div>
                {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel) => (
                        <div key={hotel.id}>
                            <div className="hotel-card">
                                <div>
                                    <img src={hotel.photo} alt={hotel.name} />
                                </div>
                                <div className="hotel-info">
                                    <h3>{hotel.name}</h3>
                                    <p>City: {hotel.city}</p>
                                    <p>
                                        Rating: {hotel.rating}{" "}
                                        <i className="fas fa-star" style={{ color: "gold" }}></i>
                                    </p>
                                    <div className="d-flex">
                                        <p className="m-2">
                                            <i class="fas fa-wifi"></i>
                                            <span>Free Wifi</span>
                                        </p>

                                        <p className="m-2"> 
                                            <i class="fas fa-tint"></i>
                                            <span>Geyser</span>
                                        </p>

                                        <p className="m-2"> 
                                        <i class="fas fa-elevator"></i>
                                            <span>Elevator</span>
                                        </p>
                                    </div>


                                    <div className="details-btn">
                                        <button className="hotels-view-details-btn">
                                            View Details
                                        </button>
                                        <button className="hotels-search-btn">Book Now</button>
                                    </div>
                                </div>
                            </div>
                            <hr />
                        </div>
                    ))
                ) : (
                    <p>No hotels found</p>
                )}
            </div>
        </div>
    );
}

export default Hotels;
