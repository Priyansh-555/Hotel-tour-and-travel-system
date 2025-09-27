import React from "react";
import { Table, Button } from "react-bootstrap";

const Support = () => {
  const tickets = [
    { id: 1, user: "John Doe", subject: "Booking issue", status: "Open" },
    { id: 2, user: "Jane Smith", subject: "Payment query", status: "Closed" },
  ];

  return (
    <div className="p-4">
      <h2>Support</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.user}</td>
              <td>{t.subject}</td>
              <td>{t.status}</td>
              <td>
                <Button variant="success" size="sm">Reply</Button>{" "}
                <Button variant="danger" size="sm">Close</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Support;
