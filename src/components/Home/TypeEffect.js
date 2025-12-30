import React, { useEffect, useMemo, useState } from "react";

export default function TypeEffect({ lines, speed = 35, pause = 800 }) {
  const text = useMemo(() => lines.join("\n"), [lines]);

  const [shown, setShown] = useState("");

  useEffect(() => {
    let i = 0;
    let cancelled = false;

    setShown("");

    const type = () => {
      if (cancelled) return;

      if (i <= text.length) {
        setShown(text.slice(0, i));
        i += 1;
        setTimeout(type, speed);
      } else {
        // restart after pause
        setTimeout(() => {
          if (!cancelled) {
            i = 0;
            setShown("");
            type();
          }
        }, pause);
      }
    };

    type();

    return () => {
      cancelled = true;
    };
  }, [text, speed, pause]);

  return (
    <div className="miniCard">
      <div className="miniTitle">Type-Effect</div>
      <pre className="typeBox">{shown}</pre>
      <div className="muted small">
        Demonstrates useEffect + state (typing animation).
      </div>
    </div>
  );
}
