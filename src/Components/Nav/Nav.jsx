import React from "react";
import "./Nav.css"; // styles moved here

const icons = [
  "fas fa-bars",         // replaces icon-reorder
  "fas fa-th-large",
  "fas fa-chart-bar",
  "fas fa-tasks",
  "fas fa-bell",
  "fas fa-archive",
  "fas fa-comment",
  "fas fa-sitemap",
  "fas fa-thumbs-up",
  "fab fa-tumblr"
];


export default function Nav() {
  return (
    <ul className="nav-list">
      {icons.map((icon, idx) => (
        <li key={idx}>
          <a className="list-item" href="#">
            <i className={icon}></i>
          </a>
        </li>
      ))}
    </ul>
  );
}
