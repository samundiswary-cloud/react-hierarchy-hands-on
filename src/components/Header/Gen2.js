import React from "react";

export default function Gen2({ gen, selected, onSelect }) {
  return (
    <button className={`card ${selected ? "selected" : ""}`} onClick={onSelect}>
      <div className="cardTitle">{gen.name}</div>
      <div className="cardMeta">{gen.year}</div>
      <div className="cardBody">{gen.highlight}</div>
    </button>
  );
}
