// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import TrafficLight from "./components/TrafficLight.jsx";

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <TrafficLight />
  </React.StrictMode>
);