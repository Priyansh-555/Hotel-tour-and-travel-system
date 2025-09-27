import React from "react";
import { Table } from "react-bootstrap";

const Payments = () => {
  const payments = [
    { id: 1, user: "John Doe", amount: 120, status: "Completed" },
    { id: 2, user: "Jane Smith", amount: 200, status: "Pending" },
  ];

  return (
    <div className="p-4">
      <h2>Payments</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.user}</td>
              <td>${p.amount}</td>
              <td>{p.status}</td>
              <td>{new Date().toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Payments;
