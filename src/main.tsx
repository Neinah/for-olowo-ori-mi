import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// LOML by Savy Henry. Starts when he taps Yes or No, and stays while he moves between pages.
const SONG = "https://www.youtube.com/embed/32lDOC3LSW8?autoplay=1&playsinline=1";

function Music() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const start = (e: MouseEvent) => {
      const word = (e.target as HTMLElement).closest("button")?.textContent;
      if (word === "Yes" || word === "No") setOn(true);
    };
    document.addEventListener("click", start, true);
    return () => document.removeEventListener("click", start, true);
  }, []);

  if (!on) return null;
  return (
    <div className="relative z-20 bg-red-950 p-4">
      <iframe className="mx-auto aspect-video w-full max-w-sm rounded-2xl" src={SONG} title="LOML by Savy Henry" allow="autoplay; encrypted-media" />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Music />
  </>
);
