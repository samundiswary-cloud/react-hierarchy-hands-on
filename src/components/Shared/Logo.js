import React from "react";

export default function Logo({ text = "LOGO", small = false }) {
  return (
    <div className={`logo ${small ? "logoSmall" : ""}`}>
      <span className="logoMark">◎</span>
      <span className="logoText">{text}</span>
    </div>
  );
}
