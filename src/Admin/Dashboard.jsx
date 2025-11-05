// src/Admin/Dashboard.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import Swal from "sweetalert2";

import Booking from "./Bookings.jsx";
import HotelManager from "./HotelManager.jsx";
import Payments from "./Payments.jsx";
import Settings from "./Settings.jsx";
import Support from "./Support.jsx";
import Tour from "./Tour.jsx";
import User from "./User.jsx";
import AdminHome from "./AdminHome.jsx";

import "css/adminCss/admin.css";

function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  
    // Delay SweetAlert slightly so it appears after navigation
    setTimeout(() => {
      Swal.fire({
        title: "Logout Successful!",
        text: "Admin logged out successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      });
    }, 100);
  };
  

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <nav
        className={`sidebar bg-dark text-white ${collapsed ? "collapsed" : ""}`}
        style={{ minHeight: "100vh" }}
      >
        <div className="d-flex sidebar-header p-3 text-center border-bottom">
            <i className="fas fa-plane-departure me-2"></i>
            <strong>GoExplore</strong>
        </div>

        <ul className="list-unstyled mt-3">
          <li>
            <Link
              to="/admin"
              className={`sidebar-link d-flex align-items-center ${location.pathname === "/admin" ? "active" : ""
                }`}
            >
              <i className="fas fa-home me-2"></i>
              <span>Home</span>
            </Link>
          </li>

          <li>
            <Link
              to="hotelmanagement"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("hotelmanagement") ? "active" : ""
                }`}
            >
              <i className="fas fa-hotel me-2"></i>
              <span>Hotels Managers</span>
            </Link>
          </li>

          <li>
            <Link
              to="booking"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("booking") ? "active" : ""
                }`}
            >
              <i className="fas fa-clipboard-list me-2"></i>
              <span>Bookings</span>
            </Link>
          </li>

          <li>
            <Link
              to="tour"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("tour") ? "active" : ""
                }`}
            >
              <i className="fas fa-globe-americas me-2"></i>
              <span>Tours & Travel</span>
            </Link>
          </li>

          <li>
            <Link
              to="user"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("user") ? "active" : ""
                }`}
            >
              <i className="fas fa-user me-2"></i>
              <span>Users / Customers</span>
            </Link>
          </li>

          <li>
            <Link
              to="payments"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("payments") ? "active" : ""
                }`}
            >
              <i className="fas fa-money-bill-wave me-2"></i>
              <span>Payments</span>
            </Link>
          </li>

          <li>
            <Link
              to="support"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("support") ? "active" : ""
                }`}
            >
              <i className="fas fa-comments me-2"></i>
              <span>Support / Messages</span>
            </Link>
          </li>

          <li>
            <Link
              to="settings"
              className={`sidebar-link d-flex align-items-center ${location.pathname.includes("settings") ? "active" : ""
                }`}
            >
              <i className="fas fa-cog me-2"></i>
              <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Navbar */}
        <nav className="main-header navbar navbar-expand bg-dark navbar-dark border-bottom">
          <div className="container-fluid d-flex justify-content-between align-items-center">
            {/* Center - Brand */}
            <span className="navbar-brand text-white font-weight-light">
              Dashboard
            </span>

            {/* Right - Icons */}
            <ul className="navbar-nav d-flex flex-row align-items-center gap-3 mb-0">

              {/* Search */}
              <li className="nav-item text-white">
                <form className="d-flex">
                  <input
                    className="form-control form-control-sm"
                    type="search"
                    placeholder="Search"
                    aria-label="Search"
                  />
                  <button className="btn btn-sm btn-primary ms-1" type="submit">
                    <i className="fas fa-search"></i>
                  </button>
                </form>
              </li>

              {/* Notifications */}
              <li className="nav-item dropdown text-white">
                <a className="nav-link text-white" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="fas fa-bell"></i>
                  <span className="badge bg-danger rounded-pill">3</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end bg-white">
                  <li><span className="dropdown-item-text text-danger">3 New Notifications</span></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item text-primary" href="#">Booking confirmed</a></li>
                  <li><a className="dropdown-item text-primary" href="#">New payment received</a></li>
                  <li><a className="dropdown-item text-primary" href="#">Support ticket created</a></li>
                </ul>
              </li>

              {/* Messages */}
              <li className="nav-item dropdown text-white">
                <a className="nav-link text-white" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="fas fa-envelope"></i>
                  <span className="badge bg-success rounded-pill">5</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end bg-white">
                  <li><span className="dropdown-item-text text-danger">5 New Messages</span></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item text-primary" href="#">John: Need details</a></li>
                  <li><a className="dropdown-item text-primary" href="#">Priya: Payment done</a></li>
                </ul>
              </li>

              {/* Profile */}
              <li className="nav-item dropdown text-white">
                <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="fas fa-user me-2"></i>
                  Admin
                </a>
                <ul className="dropdown-menu dropdown-menu-end bg-white">
                  <li><a className="dropdown-item text-primary" href="#">Profile</a></li>
                  <li><a className="dropdown-item text-primary" href="#">Settings</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </li>

            </ul>

          </div>
        </nav>

        {/* Child routes render here */}
        <div className="p-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;






