import React, { useMemo, useState } from "react";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";

export default function App() {
  const generations = useMemo(
    () => [
      { id: 1, name: "Gen 1", year: "1950–1960", highlight: "Vacuum Tubes" },
      { id: 2, name: "Gen 2", year: "1960–1970", highlight: "Transistors" },
      { id: 3, name: "Gen 3", year: "1970–1980", highlight: "ICs" },
      { id: 4, name: "Gen 4", year: "1980–Now", highlight: "Microprocessors" },
    ],
    []
  );

  const [selectedGenId, setSelectedGenId] = useState(1);
  const selectedGen = generations.find((g) => g.id === selectedGenId) || generations[0];

  return (
    <div className="app">
      <Header
        brandName="React Hierarchy Demo"
        generations={generations}
        selectedGenId={selectedGenId}
        onSelectGen={setSelectedGenId}
      />

      <main className="main">
        <Home selectedGen={selectedGen} />
      </main>

      <Footer />
    </div>
  );
}

