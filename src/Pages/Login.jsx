// // src/pages/Login.jsx
// import { useState, useEffect } from "react";
// import { Form, Button, Card, Spinner } from "react-bootstrap";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser, resetAuth } from "@/redux/authSlice";
// import Swal from "sweetalert2";
// import "css/login.css";
// import Header from "@/Components/Header.jsx";

// export default function LogIn() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { loading, error, user, success } = useSelector((state) => state.auth);

//   // Handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Handle form submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(loginUser(formData));
//   };

//   // Side effects: success/error handling
//   useEffect(() => {
//     if (success && user) {
//       if(user.role === "admin"){
//         Swal.fire({
//           icon: "success",
//           title: "Admin Login Successful ✅",
//           text: `Welcome back, Admin ${user.username || "Admin"}!`,
//         });
//         navigate("/admin")
//       }
//       else{
//         Swal.fire({
//           icon: "success",
//           title: "Login Successful ✅",
//           text: `Welcome back, ${user.username || "User"}!`,
//         });
//          navigate("/")
//       }
//       dispatch(resetAuth()); // reset state after handling
//     }

//     if (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed ❌",
//         text: error,
//       });
//       dispatch(resetAuth());
//     }
//   }, [success, error, user, navigate, dispatch]);

//   return (
//     <>

//     <Header/>

//     <div className="login-page">
//       <Card className="login-box">
//         <Card.Body>
//           <Card.Title className="text-center w-100 mb-1">LOGIN</Card.Title>

//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3" controlId="formEmail">
//               <Form.Label className="fw-bold">Email:</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter Email"
//                 required
//               />
//             </Form.Group>

//             <Form.Group className="mb-3" controlId="formPassword">
//               <Form.Label className="fw-bold">Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Enter Password"
//                 required
//               />
//             </Form.Group>

//             <Button
//               type="submit"
//               variant="primary"
//               className="w-100 mb-2"
//               disabled={loading}
//             >
//               {loading ? <Spinner animation="border" size="sm" /> : "Login"}
//             </Button>

//             <div className="d-flex justify-content-between">
//               <a href="#">Forgot Password?</a>
//             </div>

//             <p className="mt-3 text-center">
//               Don't have an account? <Link to="/signup">Sign Up</Link>
//             </p>
//           </Form>
//         </Card.Body>
//       </Card>
//     </div>
//     </>
//   );
// }
// src/pages/Login.jsx


import { useState, useEffect } from "react";
import { Form, Button, Card, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, resetAuth } from "@/redux/authSlice";
import Swal from "sweetalert2";
import "css/login.css";
import Header from "@/Components/Header.jsx";

export default function LogIn() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, user, success } = useSelector((state) => state.auth);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  // Handle login success/error
  useEffect(() => {
    if (success && user) {
      // ✅ Save user data in localStorage for navbar use
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        Swal.fire({
          icon: "success",
          title: "Admin Login Successful ✅",
          text: `Welcome back, Admin ${user.username || "Admin"}!`,
        });
        navigate("/admin");
      } else {
        Swal.fire({
          icon: "success",
          title: "Login Successful ✅",
          text: `Welcome back, ${user.username || "User"}!`,
        });
        navigate("/");
      }

      dispatch(resetAuth()); // reset Redux state after handling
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
    <>
      {/* Navbar/Header */}
      <Header />

      {/* Login Page */}
      <div className="login-page">
        <Card className="login-box">
          <Card.Body>
            <Card.Title className="text-center w-100 mb-1">LOGIN</Card.Title>

            <Form onSubmit={handleSubmit}>
              {/* Email Input */}
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label className="fw-bold">Email:</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  required
                />
              </Form.Group>

              {/* Password Input */}
              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label className="fw-bold">Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  required
                />
              </Form.Group>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-100 mb-2"
                disabled={loading}
              >
                {loading ? <Spinner animation="border" size="sm" /> : "Login"}
              </Button>

              {/* Forgot Password */}
              <div className="d-flex justify-content-between">
                <a href="#">Forgot Password?</a>
              </div>

              {/* Signup Link */}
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
