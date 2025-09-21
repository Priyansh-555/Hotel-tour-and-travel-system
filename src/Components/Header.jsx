import React from "react";
import c1 from "../assets/Images/image1.jpg";
import c2 from "../assets/Images/image1.jpg";
import c3 from "../assets/Images/image1.jpg";

import "css/header.css";
import { Navbar, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { Link } from "react-router-dom";

function Header() {
    return (
        <>
            <div className="container-fluid w-100 h-40p">
                <div className="Header">

                    <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
                        <ol className="carousel-indicators">
                            <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active"></li>
                            <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></li>
                            <li data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></li>
                        </ol>

                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img className="d-block w-100" src={c1} alt="First slide" style={{ height: '408px', objectFit: 'cover' }} />
                            </div>
                            <div className="carousel-item">
                                <img className="d-block w-100" src={c2} alt="Second slide" style={{ height: '408px', objectFit: 'cover' }} />
                            </div>
                            <div className="carousel-item">
                                <img className="d-block w-100" src={c3} alt="Third slide" style={{ height: '408px', objectFit: 'cover' }} />
                            </div>
                        </div>
                    </div>


                    <div className="sub-head">
                        <div className="container-fluid">
                            <h1>Hotel, Tour & Trekking Booking System</h1>
                            <Navbar bg="light" expand="lg" className="shadow-sm box-1">
                                <Container>
                                    {/* Brand/Logo */}
                                    <Navbar.Brand href="/">MyWebsite</Navbar.Brand>

                                    <Navbar.Toggle aria-controls="navbar-nav" />
                                    <Navbar.Collapse id="navbar-nav" className="justify-content-end">
                                        {/* All Buttons Instead of Nav Links */}
                                        <div className="d-flex gap-3">
                                            <div className="d-flex gap-4">
                                                <Link to="/"><Button className="nav-btn btn-1">Home</Button></Link>
                                                <Link to="/admin"><Button className="nav-btn btn-1">Admin</Button></Link>
                                                <Link to="..."><Button className="nav-btn btn-2">Hotels</Button></Link>
                                                <Link to="..."><Button className="nav-btn btn-3">Treaks</Button></Link>
                                                <Link to="/signup"><Button className="nav-btn btn-4">Signup</Button></Link>
                                                <Link to="/Login"><Button className="nav-btn btn-5">Login</Button></Link>
                                            </div>

                                        </div>
                                    </Navbar.Collapse>
                                </Container>
                            </Navbar>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Header;
