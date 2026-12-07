import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./estilos.css";
import App from "./App";
import { HashRouter } from "react-router-dom";  
import Proveedor from "./context/Proveedor";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <Proveedor>
        <App />
      </Proveedor>
    </HashRouter>
  </React.StrictMode>
);
