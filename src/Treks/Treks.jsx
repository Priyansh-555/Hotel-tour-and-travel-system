import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "css/Hotels.css"; // You can rename to Treks.css later
import Header from "../Components/Header.jsx";
import { fetchTreks } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Treks() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { treks, loading, error } = useSelector((state) => state.auth);

  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [difficultyFilter, setDifficultyFilter] = useState([]);
  const [durationFilter, setDurationFilter] = useState("");
  const [suitableFilter, setSuitableFilter] = useState([]);

  const NGROK_URL = "https://6b8b3fc27316.ngrok-free.app"; // ✅ backend base URL

  useEffect(() => {
    dispatch(fetchTreks());
  }, [dispatch]);

  const handleDifficultyChange = (level) => {
    setDifficultyFilter((prev) =>
      prev.includes(level)
        ? prev.filter((l) => l !== level)
        : [...prev, level]
    );
  };

  const handleSuitableChange = (option) => {
    setSuitableFilter((prev) =>
      prev.includes(option)
        ? prev.filter((s) => s !== option)
        : [...prev, option]
    );
  };

  const filteredTreks = treks.filter((trek) => {
    const matchesSearch =
      trek.name?.toLowerCase().includes(query.toLowerCase()) ||
      trek.location?.toLowerCase().includes(query.toLowerCase());

    const matchesDifficulty =
      difficultyFilter.length === 0 || difficultyFilter.includes(trek.difficulty);

    const matchesDuration =
      !durationFilter ||
      (durationFilter === "short" && trek.duration?.toLowerCase().includes("4")) ||
      (durationFilter === "medium" && trek.duration?.toLowerCase().includes("5")) ||
      (durationFilter === "long" && trek.duration?.toLowerCase().includes("7"));

    const matchesSuitable =
      suitableFilter.length === 0 ||
      suitableFilter.some((s) =>
        trek.suitable_for?.toLowerCase().includes(s.toLowerCase())
      );

    return matchesSearch && matchesDifficulty && matchesDuration && matchesSuitable;
  });

  console.log(treks[0]);

  return (
    <>
      <Header />
      <div className="hotels-page">
        {/* Sidebar Filters */}
        <div className="sidebar-box">
          <h4>Filters</h4>

          <label className="mt-3">Difficulty</label>
          {["Easy", "Moderate", "Hard"].map((level) => (
            <div className="form-check" key={level}>
              <input
                type="checkbox"
                id={level}
                className="form-check-input"
                checked={difficultyFilter.includes(level)}
                onChange={() => handleDifficultyChange(level)}
              />
              <label htmlFor={level} className="form-check-label">
                {level}
              </label>
            </div>
          ))}

          <label className="mt-3">Duration</label>
          <select
            className="form-select"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option value="">All</option>
            <option value="short">Up to 4 Days</option>
            <option value="medium">5 Days</option>
            <option value="long">7+ Days</option>
          </select>

          <label className="mt-3">Suitable For</label>
          {["Beginners", "Families", "Adventure Seekers", "Young Adults"].map(
            (option) => (
              <div className="form-check" key={option}>
                <input
                  type="checkbox"
                  id={option}
                  className="form-check-input"
                  checked={suitableFilter.includes(option)}
                  onChange={() => handleSuitableChange(option)}
                />
                <label htmlFor={option} className="form-check-label">
                  {option}
                </label>
              </div>
            )
          )}

          <button
            className="hotels-search-btn mt-3 ml-2"
            onClick={() => {
              setDifficultyFilter([]);
              setDurationFilter("");
              setSuitableFilter([]);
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
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                dateFormat="EEE, dd MMM"
                className="hotels-date-input-enhanced"
              />
              <span className="arrow"> – </span>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                dateFormat="EEE, dd MMM"
                className="hotels-date-input-enhanced"
              />
            </div>

            <div className="hotels-search-container">
              <input
                type="text"
                placeholder="Search treks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="hotels-search-input"
              />
              <button
                onClick={() => setQuery(search)}
                className="hotels-search-btn hotels-btn-enhanced"
              >
                Search
              </button>
            </div>
          </div>

          {/* Treks List */}
          <div className="hotels-container">
            {loading ? (
              <p>Loading treks...</p>
            ) : error ? (
              <p className="text-danger">{error}</p>
            ) : filteredTreks.length > 0 ? (
              filteredTreks.map((trek) => {
                // ✅ Multer + Ngrok image logic (same as hotels)
                let firstImage = "https://via.placeholder.com/400";
                if (Array.isArray(trek.images) && trek.images.length > 0) {
                  const imagePath = trek.images[0].image_url || trek.images[0];
                  firstImage = `${NGROK_URL}/${imagePath.replace(/^\/+/, "")}`;
                }

                return (
                  <div key={trek.id} className="hotel-card">
                    <div className="hotel-img-box">
                      <img
                        src={firstImage}
                        alt={trek.name}
                        className="hotel-img"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/400";
                        }}
                      />
                    </div>

                    <div className="hotel-info">
                      <h3>{trek.name}</h3>
                      <p>{trek.description}</p>
                      {trek.location && trek.state && (
                        <p>
                          Location: {trek.location}, {trek.state}
                        </p>
                      )}
                      <p>Difficulty: {trek.difficulty}</p>
                      <p>Duration: {trek.duration}</p>
                      <p>Highest Altitude: {trek.highest_altitude} ft</p>
                      {trek.suitable_for && (
                        <p>Suitable For: {trek.suitable_for}</p>
                      )}

                      <div className="details-btn d-flex mt-3">
                        <button
                          className="hotels-view-details-btn"
                          onClick={() => navigate(`/trek-details/${trek.id}`, { state: { trek } })}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center mt-5">No treks match your filters</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Treks;
