import React from "react";
import { CATEGORIES } from "../data";
import "./CategoryBar.css";

function CategoryBar({ selected, onChange }) {
  return (
    <div className="category-bar">
      {CATEGORIES.map((c) => (
        <button key={c.key} className={`cat-btn ${selected === c.key ? "cat-btn-active" : ""}`}
          onClick={() => onChange(c.key)}>
          <span className="cat-icon">{c.icon}</span> {c.label}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
