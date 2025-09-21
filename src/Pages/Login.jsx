// src/pages/Login.jsx
import { useState, useEffect } from "react";
import { Form, Button, Card, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, resetAuth } from "@/redux/authSlice";
import Swal from "sweetalert2";
import "css/login.css";

export default function LogIn() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, user, success } = useSelector((state) => state.auth);


  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  // Side effects: success/error handling
  useEffect(() => {
    if (success && user) {
      Swal.fire({
        icon: "success",
        title: "Login Successful ✅",
        text: `Welcome back, ${user.username || "User"}!`,
      });
      navigate("/"); // redirect to home (or dashboard)
      dispatch(resetAuth()); // reset state after handling
    }

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed ❌",
        text: error,
      });
      dispatch(resetAuth());
    }
  }, [success, error, user, navigate, dispatch]);

  return (
    <div className="login-page">
      <Card className="login-box">
        <Card.Body>
          <Card.Title className="text-center mb-4">Login</Card.Title>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Email:</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter User Name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                required
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="btn w-100 mb-2"
              disabled={loading}
            >
              {loading ? <Spinner animation="border" size="sm" /> : "Login"}
            </Button>

            <div className="d-flex justify-content-between">
              <a href="#">Forget Password?</a>
            </div>

            <p className="mt-3 text-center">
              Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
