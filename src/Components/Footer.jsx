import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Footer() {
  return (
    <footer className="text-center text-dark" style={{ backgroundColor: "#caced1" }}>
      {/* ===== Main Footer Section ===== */}
      <Container className="p-4">
        <Row>
          <Col md={4} className="mb-3">
            <h5 style={{ fontWeight: "bold" }}>About Us</h5>
            <p style={{ marginTop: "10px" }}>
            Our Hotel Booking and Tour & Trekking Travel Management System provides a seamless platform 
    for travelers to book hotels, tours, and trekking adventures. We aim to offer a secure, 
    user-friendly experience, while helping administrators manage bookings, itineraries, and guides efficiently. 
    Enjoy hassle-free travel planning with customized recommendations, online payments, and digital itineraries—all in one place.
            </p>
          </Col>

          <Col md={4} className="mb-3">
            <h5 style={{ fontWeight: "bold" }}>Quick Links</h5>
            <ul className="list-unstyled" style={{ marginTop: "10px" }}>
              <li>
                <a href="/Home" className="text-dark text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/Hotels" className="text-dark text-decoration-none">
                  Hotels
                </a>
              </li>
              <li>
                <a href="/Treks" className="text-dark text-decoration-none">
                 treks
                </a>
              </li>
              <li>
                <a href="/Signup" className="text-dark text-decoration-none">
                 Signup
                </a>
              </li>
              <li>
                <a href="/Login" className="text-dark text-decoration-none">
                 Login 
                </a>
              </li>
            </ul>
          </Col>

          <Col md={4} className="mb-3">
            <h5 style={{ fontWeight: "bold" }}>Contact</h5>
            <div style={{ marginTop: "10px" }}>
              <p>📍 Chandigarh, India</p>
              <p>📞 +91 7009170311</p>
              <p>✉️ bpriyansh47@gmail.com</p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* ===== Sub-Footer Image Section ===== */}
      <div style={{ backgroundColor: "#caced1" }}>
        <Container className="p-4">
          <Row>
            {[
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/113.webp",
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/111.webp",
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/112.webp",
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/114.webp",
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/115.webp",
              "https://mdbcdn.b-cdn.net/img/new/fluid/city/116.webp",
            ].map((src, index) => (
              <Col key={index} lg={2} md={4} sm={6} className="mb-3">
                <img
                  src={src}
                  alt={`city-${index}`}
                  className="w-100 rounded"
                  style={{ transition: "transform 0.3s", cursor: "pointer" }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* ===== Copyright ===== */}
      <div
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
        className="p-3"
      >
        © {new Date().getFullYear()} | Made by Priyanshu Bhandari
      </div>
    </footer>
  );
}

export default Footer;
