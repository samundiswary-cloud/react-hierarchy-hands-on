import React from "react";

export default function Evolution({ selectedGen }) {
  return (
    <div className="miniCard">
      <div className="miniTitle">Evolution</div>
      <div className="miniText">
        <b>{selectedGen.name}</b> focuses on <b>{selectedGen.highlight}</b>.
      </div>
      <div className="muted small">
        This is a child component receiving props from CardInfo.
      </div>
    </div>
  );
}
