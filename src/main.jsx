import { createRoot } from "react-dom/client";
import photo from "./assets/download.jpg";
import "./index.css";

const root = createRoot(document.querySelector("#root"));

root.render(
  <div className="card">
    <nav className="navbar">
      <img src={photo} alt="React Logo" className="logo" />
      <h1 className="heading">Rules of JSX</h1>
    </nav>

    <ul className="listItems">
      <li>Must be enclosed within a parent element or Fragment</li>
      <li>Close all tags properly</li>
      <li>Use className instead of class</li>
      <li>Use camelCase for attributes</li>
      <li>Use curly braces for JavaScript expressions</li>
    </ul>
  </div>
);