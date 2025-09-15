import { Form, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "css/login.css";

export default function LogIn() {
  return (
    <>
    <div className="login-page">
      <Card className="login-box">
        <Card.Body>
          <Card.Title className="text-center mb-4">Login</Card.Title>

          <Form>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>User Name</Form.Label>
              <Form.Control type="text" placeholder="Enter User Name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Enter Password" />
            </Form.Group>

            <Button type="submit" variant="primary" className="btn w-100 mb-2">
              Login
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
    </>
  );
}
