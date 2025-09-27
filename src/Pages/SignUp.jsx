// src/components/SignUp.jsx
import { useState, useEffect } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, resetAuth } from "@/redux/authSlice";
import OtpValidation from "../Components/otpValidation.jsx";
import ErrorDisplay from "../Components/ErrorDisplay.jsx";
import "css/signup.css";
import Header from "@/Components/Header.jsx";

export default function SignUp() {
  const dispatch = useDispatch();
  const { loading, error, fieldErrors, success, user } = useSelector((state) => state.auth);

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

  const [otpStage, setOtpStage] = useState(false);
  const [userId, setUserId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "mobile_no" || name === "emergency_contact"
          ? parseInt(value.replace(/\D/g, ""), 10) || "" // only digits, convert to integer
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      Swal.fire("Error!", "Passwords do not match!", "error");
      return;
    }
   const { confirmPassword, ...dataToSend } = formData;
    dispatch(registerUser(dataToSend));
  };

  const handleOtpVerified = () => {
    setOtpStage(false);
    setUserId(null);
    Swal.fire("Success!", "You are fully registered 🎉", "success");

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

  useEffect(() => {
    if (success && user) {
      const id = user.user?.id;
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

  return (
    <>
      <Header/>

    <div className="signup-page">
      {otpStage && userId ? (
        <OtpValidation userId={userId} onVerified={handleOtpVerified} />
      ) : (
        <Card className="signup-box">
        <Card.Body>
          <Card.Title className="text-center w-100 mb-3">Sign Up</Card.Title>
          <Form onSubmit={handleSubmit}>
      
            {/** First Name **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">First Name</Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.firstName} />
            </Form.Group>
      
            {/** Last Name **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Last Name</Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.lastName} />
            </Form.Group>
      
            {/** Mobile **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Mobile Number</Form.Label>
              <Form.Control
                type="text"
                name="mobile_no"
                value={formData.mobile_no}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.mobile_no} />
            </Form.Group>
      
            {/** Email **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.email} />
            </Form.Group>
      
            {/** DOB **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">D.O.B</Form.Label>
              <Form.Control
                type="date"
                name="d_o_b"
                value={formData.d_o_b}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.d_o_b} />
            </Form.Group>
      
            {/** Gender **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Gender</Form.Label>
              <div>
                {["Male", "Female", "Other"].map((g) => (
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
              <ErrorDisplay error={fieldErrors.gender} />
            </Form.Group>
      
            {/** Emergency Contact **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Emergency Contact</Form.Label>
              <Form.Control
                type="text"
                name="emergency_contact"
                value={formData.emergency_contact}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.emergency_contact} />
            </Form.Group>
      
            {/** Password **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.password} />
            </Form.Group>
      
            {/** Confirm Password **/}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Confirm Password</Form.Label>
              <Form.Control
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <ErrorDisplay error={fieldErrors.confirmPassword} />
            </Form.Group>
      
            {/** General Error **/}
            {error && <ErrorDisplay error={error} />}
      
            <Button type="submit" variant="success" className="w-100 mb-2" disabled={loading}>
              {loading ? "Signing Up..." : "Sign Up"}
            </Button>
      
            <p className="mt-2 text-center">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </Form>
        </Card.Body>
      </Card>
      
      )}
    </div>
    </>
  );
}
