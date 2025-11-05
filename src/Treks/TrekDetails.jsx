// TrekDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "../Components/Header.jsx";
import "css/Hotels.css"; // reuse or rename to TrekDetails.css

function TrekDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const trekFromState = state?.trek;

  const [trek, setTrek] = useState(trekFromState || null);
  const [loading, setLoading] = useState(!trekFromState);
  const [error, setError] = useState("");

  const NGROK_URL = "https://6b8b3fc27316.ngrok-free.app";

  useEffect(() => {
    if (trekFromState) return;

    const fetchTrekDetails = async () => {
      try {
        const res = await fetch(`${NGROK_URL}/treks/${id}`);
        const contentType = res.headers.get("content-type");

        if (!res.ok) throw new Error("Failed to fetch trek details");
        if (contentType && contentType.includes("application/json")) {
          const data = await res.json();
          setTrek(data);
        } else {
          throw new Error("Backend did not return JSON");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrekDetails();
  }, [id, trekFromState]);

  if (loading) return <p className="text-center mt-5">Loading trek details...</p>;
  if (error) return <p className="text-center text-danger mt-5">{error}</p>;
  if (!trek) return <p className="text-center mt-5">No details available</p>;

  // Trek images handling
  const trekImages = Array.isArray(trek.images)
    ? trek.images.map((img) => `${NGROK_URL}/${(img.image_url || img).replace(/^\/+/, "")}`)
    : [];

  // Split inclusions/exclusions into arrays
  const inclusions = trek.inclusions ? trek.inclusions.split(",").map((i) => i.trim()) : [];
  const exclusions = trek.exclusions ? trek.exclusions.split(",").map((i) => i.trim()) : [];

  return (
    <>
      <Header />

      <div className="container trek-overview card p-4 mb-5 mt-3 shadow-lg rounded" style={{ backgroundColor: "#f8f9fa" }}>
        <button className="btn btn-outline-primary mb-4" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <h1 className="mb-3">{trek.name}</h1>
        <p className="text-muted mb-2">{trek.basecamp}, {trek.location || "Location not specified"}</p>

        {/* Trek Images */}
        {trekImages.length > 0 ? (
          <div className="trek-gallery mb-4 d-flex justify-content-center gap-2 flex-wrap">
            {trekImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Trek ${i}`}
                className="rounded shadow"
                style={{ width: "300px", height: "200px", objectFit: "cover" }}
                onError={(e) => (e.target.src = "https://via.placeholder.com/300x200")}
              />
            ))}
          </div>
        ) : (
          <img
            src="https://via.placeholder.com/300x200"
            alt="placeholder"
            className="rounded shadow mb-4"
          />
        )}

        {/* Trek Info */}
        <div className="trek-info mb-3">
          <p><strong>Difficulty:</strong> {trek.difficulty}</p>
          <p><strong>Duration:</strong> {trek.duration}</p>
          <p><strong>Highest Altitude:</strong> {trek.highest_altitude} ft</p>
          <p><strong>Suitable For:</strong> {trek.suitable_for}</p>
          <p><strong>Accommodation Type:</strong> {trek.accommodation_type}</p>
          <p><strong>Pickup Details:</strong> {trek.pickup_details}</p>
          <p><strong>Dropoff Details:</strong> {trek.dropoff_details}</p>
          <p><strong>Fitness Criteria:</strong> {trek.fitness_criteria}</p>
          <p><strong>Total Distance:</strong> {trek.total_distance} km</p>
        </div>

        <h4 className="mt-4">Description</h4>
        <p>{trek.description}</p>

        {/* Inclusions */}
        {inclusions.length > 0 && (
          <>
            <h4 className="mt-4">Inclusions</h4>
            <ul>
              {inclusions.map((inc, i) => <li key={i}>{inc}</li>)}
            </ul>
          </>
        )}

        {/* Exclusions */}
        {exclusions.length > 0 && (
          <>
            <h4 className="mt-4">Exclusions</h4>
            <ul>
              {exclusions.map((exc, i) => <li key={i}>{exc}</li>)}
            </ul>
          </>
        )}

        {/* Itinerary */}
        {trek.itinerary && (
          <>
            <h4 className="mt-4">Itinerary</h4>
            <p>{trek.itinerary}</p>
          </>
        )}
      </div>
    </>
  );
}

export default TrekDetails;
