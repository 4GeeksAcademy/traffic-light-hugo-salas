import { useState } from "react";
import "../style.css";

export default function TrafficLight() {
  const [color, setColor] = useState("red");

  return (
    <div id="container">
      <div
        className={`light red ${color === "red" ? "on" : ""}`}
        onClick={() => setColor("red")}
      />

      <div
        className={`light yellow ${color === "yellow" ? "on" : ""}`}
        onClick={() => setColor("yellow")}
      />

      <div
        className={`light green ${color === "green" ? "on" : ""}`}
        onClick={() => setColor("green")}
      />
    </div>
  );
}
