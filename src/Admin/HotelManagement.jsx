import React from "react";
import { Card, Table, Button, Container, Row, Col } from "react-bootstrap";

const HotelManagement = () => {
  return (
    <div className="p-4" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Rooms</Card.Title>
              <Card.Text className="fs-4">120</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Booked Rooms</Card.Title>
              <Card.Text className="fs-4">75</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Pending Bookings</Card.Title>
              <Card.Text className="fs-4">15</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Revenue</Card.Title>
              <Card.Text className="fs-4">$12,450</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Bookings Table */}
      <Card className="shadow-sm">
        <Card.Header className="bg-white">Recent Bookings</Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Room</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>John Doe</td>
                <td>Deluxe 101</td>
                <td>2025-09-23</td>
                <td>2025-09-26</td>
                <td><span className="text-success">Confirmed</span></td>
                <td><Button variant="primary" size="sm">View</Button></td>
              </tr>
              <tr>
                <td>2</td>
                <td>Mary Smith</td>
                <td>Suite 202</td>
                <td>2025-09-24</td>
                <td>2025-09-27</td>
                <td><span className="text-warning">Pending</span></td>
                <td><Button variant="primary" size="sm">View</Button></td>
              </tr>
              {/* Add more rows dynamically */}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default HotelManagement;

