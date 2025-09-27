// ./src/Hotel/HotelDashboard.jsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import Header from "../Components/Header.jsx";

import "css/adminCss/admin.css";

function HotelDashboard() {
     const [collapsed, setCollapsed] = useState(false);
      const navigate = useNavigate();

      return (
        <div className="d-flex">
          {/* Sidebar */}
          <nav
                  className={`sidebar bg-dark text-white ${collapsed ? "collapsed" : ""}`}
                  style={{ minHeight: "100vh" }}
                >
                  <div className="d-flex sidebar-header p-3 text-center border-bottom">
                    <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
                      <i className="fas fa-plane-departure me-2"></i>
                      <strong>GoExplore</strong>
                    </a>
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
                        <span>Hotels Management</span>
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
        <Header/>
         {/* Child routes render here */}
                <div className="p-3">
                  <Outlet />
                </div>
              </div>
            </div>
          );

}
export default HotelDashboard;