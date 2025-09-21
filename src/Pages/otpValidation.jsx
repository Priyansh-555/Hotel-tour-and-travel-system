// src/components/OtpValidation.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { verifyOtp, resetAuth } from "@/redux/authSlice";
import Swal from "sweetalert2";
import { Form, Button, Card } from "react-bootstrap";
import "css/signup.css";

export default function OtpValidation({ userId, onVerified }) {
  const [otp, setOtp] = useState("");
  const dispatch = useDispatch();

  // ✅ use otpVerified instead of success
  const { loading, otpVerified, error } = useSelector((state) => state.auth);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!otp || otp.length < 4) {
      Swal.fire("Error!", "Please enter a valid OTP", "error");
      return;
    }

    dispatch(verifyOtp({ userId, otp }));
  };

  // Watch Redux state for OTP result
  useEffect(() => {
    if (otpVerified) {
      Swal.fire("Success!", "OTP verified successfully ✅", "success");
      onVerified(); // tell parent signup page that OTP is done
      dispatch(resetAuth());
    }

    if (error) {
      Swal.fire("Error!", error, "error");
      dispatch(resetAuth());
    }
  }, [otpVerified, error, dispatch, onVerified]);

  return (
    <div className="otp-page">
      <Card className="otp-box">
        <Card.Body>
          <Card.Title className="text-center mb-3">
            OTP Verification
          </Card.Title>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Enter OTP sent to your email</Form.Label>
              <Form.Control
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "")) // allow only numbers
                }
                required
              />
            </Form.Group>

            <Button
              type="submit"
              variant="success"
              className="w-100"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
