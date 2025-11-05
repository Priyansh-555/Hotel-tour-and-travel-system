import Header from "@/Components/Header.jsx";
import Footer from "@/Components/Footer.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faStar, faMoneyBill, faGlobe, faPlane, faHotel, faUmbrellaBeach, faRoute } from "@fortawesome/free-solid-svg-icons";

import { Container, Row, Col, Card } from "react-bootstrap";

import paris from "image/paris.jpg";
import newYork from "image/new-york.avif";
import mountain from "image/mountain.jpeg";
import bali from "image/bali.jpeg";

import "css/homepage.css";
import { Carousel } from "react-bootstrap";

export default function HomePage() {
  const destinations = [
    { img: paris, title: "PARIS" },
    { img: newYork, title: "NEW YORK" },
    { img: mountain, title: "MOUNTAIN" },
    { img: bali, title: "BALI" },
  ];

  const features = [
    { icon: faThumbsUp, title: "Best Price", text: "Unbeatable Prices, Unforgettable Experiences", color: "primary" },
    { icon: faStar, title: "Top Rated", text: "Customer satisfaction is our priority", color: "warning" },
    { icon: faMoneyBill, title: "Affordable", text: "Travel smart, spend less", color: "success" },
    { icon: faGlobe, title: "Global Destinations", text: "Explore the world with us", color: "info" },
  ];

  const services = [
    { icon: faPlane, title: "Flight Booking", text: "Book flights to any destination easily", color: "primary" },
    { icon: faHotel, title: "Hotel Reservations", text: "Stay in the best hotels at great prices", color: "warning" },
    { icon: faUmbrellaBeach, title: "Beach Packages", text: "Relax and enjoy exclusive beach experiences", color: "success" },
    { icon: faRoute, title: "Custom Tours", text: "Tailored tours to fit your schedule and budget", color: "info" },
  ];

  return (
    <>
      <Header />

      {/* Carousel Section */}
      <Container-fluid className="mb-3 mt-3">
        <Carousel>
          {destinations.map((dest, idx) => (
            <Carousel.Item key={idx}>
              <img
                className="d-block w-100 rounded-4"
                src={dest.img}
                alt={dest.title}
                style={{ height: "400px", objectFit: "cover" }}
              />
              <Carousel.Caption>
                <h3>{dest.title}</h3>
                <p>Explore {dest.title} with amazing packages!</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container-fluid>

      <Container fluid className="py-5 bg-light">
        {/* Popular Destinations */}
        <Container className="mb-5">
          <h2 className="text-center mb-4 fw-bold">Popular Destinations</h2>
          <Row className="g-4 justify-content-center">
            {destinations.map((dest, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} lg={3}>
                <Card className="h-100 shadow-lg border-0 rounded-4 overflow-hidden destination-card">
                  <Card.Img
                    variant="top"
                    src={dest.img}
                    className="destination-img"
                  />
                  <Card.Body className="text-center">
                    <Card.Title className="fw-bold">{dest.title}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>

        {/* Why Choose Us */}
        <Container className="mt-5">
          <h2 className="text-center mb-4 fw-bold">Why Choose Us</h2>
          <Row className="g-4 justify-content-center">
            {features.map((feat, idx) => (
              <Col key={idx} xs={12} sm={6} md={3}>
                <Card className="text-center h-100 shadow-lg p-4 rounded-4 feature-card">
                  <div
                    className={`feature-icon mb-3 bg-${feat.color} text-white rounded-circle d-flex align-items-center justify-content-center mx-auto`}
                    style={{ width: "60px", height: "60px" }}
                  >
                    <FontAwesomeIcon icon={feat.icon} size="lg" />
                  </div>
                  <Card.Body>
                    <Card.Title className="fw-bold">{feat.title}</Card.Title>
                    <Card.Text className="text-muted">{feat.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>

        {/* Our Services */}
        <Container className="mt-5">
          <h2 className="text-center mb-4 fw-bold">Our Services</h2>
          <Row className="g-4 justify-content-center">
            {services.map((service, idx) => (
              <Col key={idx} xs={12} sm={6} md={3}>
                <Card className="text-center h-100 shadow-lg p-4 rounded-4 service-card">
                  <div
                    className={`service-icon mb-3 bg-${service.color} text-white rounded-circle d-flex align-items-center justify-content-center mx-auto`}
                    style={{ width: "60px", height: "60px" }}
                  >
                    <FontAwesomeIcon icon={service.icon} size="lg" />
                  </div>
                  <Card.Body>
                    <Card.Title className="fw-bold">{service.title}</Card.Title>
                    <Card.Text className="text-muted">{service.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>


        {/* footer */}
        <container-fluid>
          <Footer />
        </container-fluid>
    </>
  );
}
