// src/components/User.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetAuth } from "../redux/authSlice";
import { fetchUsers } from "../redux/userSlice";
import { Alert, Button, Form, Spinner, Table } from "react-bootstrap";

const User = () => {
  const dispatch = useDispatch();

  // Auth slice state
  const { user: newUser, loading: authLoading, error: authError, fieldErrors, success } = useSelector(
    (state) => state.auth
  );

  // Users slice state
  const { data: users, loading: usersLoading, error: usersError } = useSelector(
    (state) => state.users
  );

  // Local state for form
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile_no: "",
    email: "",
    d_o_b: "",
    gender: "",
    password: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle registration
  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(registerUser(formData));
  };

  // After successful registration, reset form and refresh users list
  useEffect(() => {
    if (success && newUser) {
      dispatch(resetAuth());       // reset auth state
      setFormData({
        firstName: "",
        lastName: "",
        mobile_no: "",
        email: "",
        d_o_b: "",
        gender: "",
        password: "",
      });

      // Fetch updated users list from backend
      dispatch(fetchUsers());
    }
  }, [success, newUser, dispatch]);

  // Initial fetch of users list when component mounts
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="p-4">
      <h2>Register User</h2>
      <Form onSubmit={handleRegister} className="mb-4">
        <Form.Control name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="mb-2" />
        {fieldErrors.firstName && <span style={{ color: "red" }}>{fieldErrors.firstName}</span>}

        <Form.Control name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="mb-2" />
        {fieldErrors.lastName && <span style={{ color: "red" }}>{fieldErrors.lastName}</span>}

        <Form.Control name="mobile_no" placeholder="Mobile No" value={formData.mobile_no} onChange={handleChange} className="mb-2" />
        {fieldErrors.mobile_no && <span style={{ color: "red" }}>{fieldErrors.mobile_no}</span>}

        <Form.Control name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="mb-2" />
        {fieldErrors.email && <span style={{ color: "red" }}>{fieldErrors.email}</span>}

        <Form.Control name="d_o_b" type="date" value={formData.d_o_b} onChange={handleChange} className="mb-2" />

        <Form.Select name="gender" value={formData.gender} onChange={handleChange} className="mb-2">
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </Form.Select>

        <Form.Control name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} className="mb-2" />

        <Button type="submit" disabled={authLoading}>Register</Button>
      </Form>

      {/* Auth status */}
      {authLoading && <Spinner animation="border" />}
      {authError && <Alert variant="danger">{authError}</Alert>}
      {success && newUser && (
        <Alert variant="success">
          Registration successful! User ID: {newUser?.user?.id || newUser?.user?._id}
        </Alert>
      )}

      {/* Users list */}
      <h3>Registered Users</h3>
      {usersLoading ? (
        <Spinner animation="border" />
      ) : usersError ? (
        <Alert variant="danger">{usersError}</Alert>
      ) : users.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Gender</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id || u.id}>
                <td>{u._id || u.id}</td>
                <td>{u.firstName} {u.lastName}</td>
                <td>{u.email}</td>
                <td>{u.mobile_no}</td>
                <td>{u.gender}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
};

export default User;
