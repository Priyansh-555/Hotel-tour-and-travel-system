import React from "react";
import { Form, Button } from "react-bootstrap";

const Settings = () => {
  return (
    <div className="p-4">
      <h2>Settings</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Site Name</Form.Label>
          <Form.Control type="text" placeholder="Enter site name" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Contact Email</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Admin Password</Form.Label>
          <Form.Control type="password" placeholder="New password" />
        </Form.Group>
        <Button variant="primary">Save Changes</Button>
      </Form>
    </div>
  );
};

export default Settings;
