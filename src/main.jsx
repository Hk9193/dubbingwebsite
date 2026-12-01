import React from "react";
import ReactDOM from "react-dom/client";
import { SiteDialogs } from "./SiteDialogs";
import App from "./App";
import "./index.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SiteDialogs><App /></SiteDialogs>
  </React.StrictMode>,
);
