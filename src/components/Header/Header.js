import React from "react";
import Logo from "../Shared/Logo";
import Generations from "./Generations";

export default function Header({ brandName, generations, selectedGenId, onSelectGen }) {
  return (
    <header className="header">
      <div className="headerRow">
        <Logo text="LOGO" />
        <div className="headerTitle">
          <div className="title">{brandName}</div>
          <div className="subtitle">Component Tree: index.js → App.js → Header/Home/Footer</div>
        </div>
      </div>

      <Generations
        generations={generations}
        selectedGenId={selectedGenId}
        onSelectGen={onSelectGen}
      />
    </header>
  );
}
