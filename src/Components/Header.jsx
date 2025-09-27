import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap"; // <-- fixed
import { Link } from "react-router-dom";
import "css/header.css";

function Header() {
    return (
        <>
            {/* Top Bar */}
            <div className="top-bar d-flex justify-content-between align-items-center px-3 py-1">
                <div>Call Us: +91 9876543210</div>
                <div>info@mywebsite.com</div>
            </div>

            {/* Navbar */}
            <Navbar
                bg="primary"
                expand="lg"
                variant="dark"
                className="shadow-sm"
                style={{ position: "fixed", top: 0, width: "100%", zIndex: 1000 }}
            >
                <Container>
                    {/* Brand / Logo */}
                    <i className="fas fa-plane-departure me-2"></i>
                    <Navbar.Brand as={Link} to="/">GoExplore</Navbar.Brand>

                    <Navbar.Toggle aria-controls="navbar-nav" />
                    <Navbar.Collapse id="navbar-nav" className="justify-content-end">
                        <Nav className="d-flex gap-3 flex-wrap text-white">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/hotels">Hotels</Nav.Link>
                            <Nav.Link as={Link} to="/treks">Treks</Nav.Link>
                            <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
                            <Nav.Link as={Link} to="/login">Login</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

        </>
    );
}

export default Header;
