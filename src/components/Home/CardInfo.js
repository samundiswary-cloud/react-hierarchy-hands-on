import React from "react";
import Evolution from "./Evolution";
import TypeEffect from "./TypeEffect";
import Logo from "../Shared/Logo";

export default function CardInfo({ selectedGen }) {
  return (
    <div className="panel">
      <div className="panelTitle">Card-Info</div>

      <div className="row">
        <div className="pill">
          Selected: <b>{selectedGen.name}</b> ({selectedGen.year})
        </div>
      </div>

      <div className="grid2">
        <Evolution selectedGen={selectedGen} />
        <TypeEffect
          lines={[
            `You selected ${selectedGen.name}`,
            `Key highlight: ${selectedGen.highlight}`,
            `React updates UI using state + props`,
            `Next: React → REST API → Database`,
          ]}
          speed={30}
          pause={900}
        />
      </div>

      <div className="row end">
        <Logo text="LOGO" small />
      </div>
    </div>
  );
}
