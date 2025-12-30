import React from "react";
import Gen1 from "./Gen1";
import Gen2 from "./Gen2";
import Gen3 from "./Gen3";
import Gen4 from "./Gen4";

export default function Generations({ generations, selectedGenId, onSelectGen }) {
  return (
    <section className="panel">
      <div className="panelTitle">Generations</div>
      <div className="genGrid">
        <Gen1 gen={generations[0]} selected={selectedGenId === 1} onSelect={() => onSelectGen(1)} />
        <Gen2 gen={generations[1]} selected={selectedGenId === 2} onSelect={() => onSelectGen(2)} />
        <Gen3 gen={generations[2]} selected={selectedGenId === 3} onSelect={() => onSelectGen(3)} />
        <Gen4 gen={generations[3]} selected={selectedGenId === 4} onSelect={() => onSelectGen(4)} />
      </div>
      <div className="hint">
        Click a Gen card → state updates in <b>App.js</b> → props flow down to <b>Home</b>
      </div>
    </section>
  );
}
