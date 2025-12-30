import React, { useMemo, useState } from "react";
import Search from "./Search";
import CardInfo from "./CardInfo";

export default function Home({ selectedGen }) {
  const allTopics = useMemo(
    () => [
      { key: "ui", label: "UI is component-based" },
      { key: "vdom", label: "Virtual DOM updates efficiently" },
      { key: "spa", label: "SPA: no full page reload" },
      { key: "api", label: "Frontend talks to backend via APIs" },
      { key: "reuse", label: "Reusable UI components" },
    ],
    []
  );

  const [query, setQuery] = useState("");

  const filtered = allTopics.filter((t) =>
    t.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="home">
      <div className="homeLeft">
        <Search value={query} onChange={setQuery} />
        <div className="list">
          <div className="panelTitle">Search Results</div>
          {filtered.length === 0 ? (
            <div className="muted">No matching topics.</div>
          ) : (
            filtered.map((t) => (
              <div key={t.key} className="listItem">
                • {t.label}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="homeRight">
        <CardInfo selectedGen={selectedGen} />
      </div>
    </section>
  );
}
