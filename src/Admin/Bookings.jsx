import React, { useState } from "react";
import { Card, Form, Button, Table, Row, Col, Container, Badge } from "react-bootstrap";

const Bookings = () => {
  // Form State
  const [bookingData, setBookingData] = useState({
    customerName: "",
    roomNumber: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  // Bookings List State
  const [bookings, setBookings] = useState([
    {
      id: 1,
      customerName: "John Doe",
      roomNumber: "Deluxe 101",
      checkIn: "2025-09-23",
      checkOut: "2025-09-26",
      guests: 2,
      status: "Confirmed",
    },
    {
      id: 2,
      customerName: "Mary Smith",
      roomNumber: "Suite 202",
      checkIn: "2025-09-24",
      checkOut: "2025-09-27",
      guests: 3,
      status: "Pending",
    },
  ]);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      id: bookings.length + 1,
      ...bookingData,
      status: "Pending",
    };
    setBookings([newBooking, ...bookings]);
    setBookingData({
      customerName: "",
      roomNumber: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
    });
    alert("Booking Created Successfully!");
  };

  return (
    <Container fluid className="p-4">
      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Bookings</Card.Title>
              <Card.Text className="fs-4">{bookings.length}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Pending Bookings</Card.Title>
              <Card.Text className="fs-4">
                {bookings.filter(b => b.status === "Pending").length}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Confirmed Bookings</Card.Title>
              <Card.Text className="fs-4">
                {bookings.filter(b => b.status === "Confirmed").length}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Guests</Card.Title>
              <Card.Text className="fs-4">
                {bookings.reduce((acc, b) => acc + Number(b.guests), 0)}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Booking Form */}
      <Card className="shadow-sm mb-4">
        <Card.Header>Create New Booking</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Customer Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="customerName"
                    value={bookingData.customerName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Room Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="roomNumber"
                    value={bookingData.roomNumber}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Check-In Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="checkIn"
                    value={bookingData.checkIn}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Check-Out Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="checkOut"
                    value={bookingData.checkOut}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Number of Guests</Form.Label>
              <Form.Control
                type="number"
                name="guests"
                min="1"
                value={bookingData.guests}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button type="submit" variant="success">
              Submit Booking
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Bookings Table */}
      <Card className="shadow-sm">
        <Card.Header>Recent Bookings</Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Room</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, index) => (
                <tr key={b.id}>
                  <td>{index + 1}</td>
                  <td>{b.customerName}</td>
                  <td>{b.roomNumber}</td>
                  <td>{b.checkIn}</td>
                  <td>{b.checkOut}</td>
                  <td>{b.guests}</td>
                  <td>
                    <Badge bg={b.status === "Confirmed" ? "success" : "warning"}>
                      {b.status}
                    </Badge>
                  </td>
                  <td>
                    <Button variant="primary" size="sm" className="me-2">
                      View
                    </Button>
                    <Button variant="danger" size="sm">
                      Cancel
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Bookings;
