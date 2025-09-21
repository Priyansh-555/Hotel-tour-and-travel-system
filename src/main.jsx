import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Admin dashboard LTE imports 
import "bootstrap/dist/css/bootstrap.min.css";
import "admin-lte/dist/css/adminlte.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "jquery/dist/jquery.min.js";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "admin-lte/dist/js/adminlte.min.js";





import "css/index.css";
import { Provider } from "react-redux";
import { store } from "./redux/store";

import App from './App.jsx';


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>

      <App />
    </Provider>
  </StrictMode>
);
