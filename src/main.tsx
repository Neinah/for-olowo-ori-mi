import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// LOML by Savy Henry. It sits outside the pages, so it keeps playing as he moves around.
const SONG = "https://www.youtube.com/embed/32lDOC3LSW8?playsinline=1";

createRoot(document.getElementById("root")!).render(
  <>
    <div className="relative z-20 bg-red-950 px-4 py-3 text-center text-rose-50">
      <p className="mb-2 font-script text-2xl">Press play first, my love 🎵</p>
      <iframe
        className="mx-auto aspect-video w-full max-w-xs rounded-2xl"
        src={SONG}
        title="LOML by Savy Henry"
        allow="autoplay; encrypted-media"
      />
    </div>
    <App />
  </>
);
