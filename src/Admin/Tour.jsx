import React from "react";
import { Table, Button } from "react-bootstrap";

const Tour = () => {
  const tours = [
    { id: 1, name: "Himalayan Trek", price: 300, duration: "5 Days" },
    { id: 2, name: "Beach Tour", price: 200, duration: "3 Days" },
  ];

  return (
    <div className="p-4">
      <h2>Tours</h2>
      <Button className="mb-3">Add Tour</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tour Name</th>
            <th>Price</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tours.map((tour) => (
            <tr key={tour.id}>
              <td>{tour.id}</td>
              <td>{tour.name}</td>
              <td>${tour.price}</td>
              <td>{tour.duration}</td>
              <td>
                <Button variant="info" size="sm">Edit</Button>{" "}
                <Button variant="danger" size="sm">Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Tour;
