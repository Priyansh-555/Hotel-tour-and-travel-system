// src/components/SignUp.jsx
import { useState, useEffect } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetAuth } from "@/redux/authSlice";
import OtpValidation from "./otpValidation.jsx";
import "css/signup.css";

export default function SignUp() {
  const dispatch = useDispatch();
  const { loading, error, success, user } = useSelector((state) => state.auth);

  // ----- Form state -----
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile_no: "",
    email: "",
    d_o_b: "",
    gender: "male",
    emergency_contact: "",
    password: "",
    confirmPassword: "",
  });

  // ----- OTP stage state -----
  const [otpStage, setOtpStage] = useState(false);
  const [userId, setUserId] = useState(null);

  // ----- Handle input change -----
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value, // just store as string
    }));
  };


  // ----- Form submit handler -----
  const handleSubmit = (e) => {
    e.preventDefault();

    // Check passwords match
    if (formData.password !== formData.confirmPassword) {
      Swal.fire("Error!", "Passwords do not match!", "error");
      return;
    }

    // Exclude confirmPassword before sending
    const { confirmPassword, ...dataToSend } = formData;
    dispatch(registerUser(dataToSend));
  };

  // ----- OTP verified callback -----
  const handleOtpVerified = () => {
    setOtpStage(false);
    setUserId(null);
    Swal.fire("Success!", "You are fully registered 🎉", "success");

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      mobile_no: "",
      email: "",
      d_o_b: "",
      gender: "male",
      emergency_contact: "",
      password: "",
      confirmPassword: "",
    });
  };

  // ----- Watch Redux state for registration success/error -----
  useEffect(() => {
    if (success && user) {
      // ✅ Extract ID correctly from backend response
      const id = user.user?.id;
  
      console.log("Backend user object:", user);
      console.log("Extracted userId:", id);
  
      if (id) {
        setUserId(id);
        setOtpStage(true);
        Swal.fire("Signup Successful ✅", "OTP sent to your email!", "success").then(() => {
          dispatch(resetAuth());
        });
      }
    }
  
    if (error) {
      Swal.fire("Signup Failed ❌", error, "error");
      dispatch(resetAuth());
    }
  }, [success, error, user, dispatch]);
  

  // ----- Render -----
  return (
      <div className="signup-page">
        {otpStage && userId ? (
          <OtpValidation userId={userId} onVerified={handleOtpVerified} />
        ) : (
          <Card className="signup-box">
            <Card.Body>
              <Card.Title className="text-center mb-2">Sign Up</Card.Title>
              <Form onSubmit={handleSubmit}>
                {/* First Name */}
                <Form.Group className="mb-0">
                  <Form.Label>First Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Last Name */}
                <Form.Group className="mb-0">
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Mobile */}
                <Form.Group className="mb-0">
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control
                    type="text"
                    name="mobile_no"
                    value={formData.mobile_no}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Email */}
                <Form.Group className="mb-0">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* DOB */}
                <Form.Group className="mb-0">
                  <Form.Label>D.O.B</Form.Label>
                  <Form.Control
                    type="date"
                    name="d_o_b"
                    value={formData.d_o_b}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Gender */}
                <Form.Group className="mb-0">
                  <Form.Label>Gender</Form.Label>
                  <div>
                    {["male", "female", "other"].map((g) => (
                      <Form.Check
                        inline
                        key={g}
                        type="radio"
                        id={`gender-${g}`}
                        label={g}
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={handleChange}
                        required
                      />
                    ))}
                  </div>
                </Form.Group>

                {/* Emergency Contact */}
                <Form.Group className="mb-0">
                  <Form.Label>Emergency Contact</Form.Label>
                  <Form.Control
                    type="text"
                    name="emergency_contact"
                    value={formData.emergency_contact}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Password */}
                <Form.Group className="mb-0">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Confirm Password */}
                <Form.Group className="mb-0">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button type="submit" variant="success" className="w-100" disabled={loading}>
                  {loading ? "Signing Up..." : "Sign Up"}
                </Button>

                <p className="mt-3 text-center">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </Form>
            </Card.Body>
          </Card>
        )}
      </div>
      );
}
