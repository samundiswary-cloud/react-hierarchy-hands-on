import React from "react";

export default function Search({ value, onChange }) {
  return (
    <div className="panel">
      <div className="panelTitle">Search</div>
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type: API, SPA, UI, Virtual DOM..."
      />
      <div className="muted small">
        This demonstrates state in Home and filtering UI in React.
      </div>
    </div>
  );
}
