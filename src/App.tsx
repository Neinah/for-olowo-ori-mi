import { useState } from "react";
import { FocusCards } from "@/components/ui/focus-cards";
import { coupons } from "./coupons";

const button = "rounded-full px-10 py-3 text-lg font-bold cursor-pointer";

function load(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem("coupons") ?? "{}") ?? {};
  } catch {
    return {};
  }
}

function Opening({ onDone }: { onDone: () => void }) {
  const [said, setSaid] = useState<"yes" | "no" | null>(null);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-red-800 px-6 text-center text-rose-50">
      <h1 className="font-serif text-4xl md:text-6xl">Merry Christmas MY LOVE, OLOWO ORI MI</h1>
      <p className="max-w-md text-lg">I wanna share the spirit of love and warmth in my heart... yes, coded.</p>
      {said ? (
        <>
          <p className="text-2xl font-bold" role="status">
            {said === "no" ? "Psycheeee it's a yes 😘" : "Mwah 😘"}
          </p>
          <button className={`${button} bg-rose-50 text-red-800`} onClick={onDone}>Open your gift</button>
        </>
      ) : (
        <>
          <p className="text-3xl font-bold">Kiss me?</p>
          <div className="flex gap-4">
            <button className={`${button} bg-rose-50 text-red-800`} onClick={() => setSaid("yes")}>Yes</button>
            <button className={`${button} border-2 border-rose-50`} onClick={() => setSaid("no")}>No</button>
          </div>
        </>
      )}
    </main>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [used, setUsed] = useState(load);
  const [message, setMessage] = useState("");

  if (!opened) return <Opening onDone={() => setOpened(true)} />;

  function redeem(title: string) {
    if (!window.confirm(`Redeem "${title}"?`)) return;
    const next = { ...used, [title]: (used[title] ?? 0) + 1 };
    setUsed(next);
    try {
      localStorage.setItem("coupons", JSON.stringify(next));
    } catch {}
    setMessage(`I'm redeeming my coupon: ${title} 😌`);
  }

  const cards = coupons.map(({ title, unlimited, src }) => {
    const count = used[title] ?? 0;
    const spent = count > 0 && !unlimited;
    return {
      title,
      src,
      used: spent,
      label: spent ? "Redeemed ✓" : unlimited && count ? `Used ${count}×, tap again` : "Tap to redeem",
      onClick: () => !spent && redeem(title),
    };
  });

  return (
    <main className="min-h-svh bg-rose-50 px-4 py-10 text-center text-red-950">
      <h1 className="mb-8 font-serif text-4xl text-red-700">Your love coupons</h1>
      <FocusCards cards={cards} />
      <p className="mx-auto mt-10 max-w-md italic">
        PS: I wanted to use our pictures but figured we had none together.
      </p>
      {message && (
        <div className="fixed inset-x-4 bottom-4 mx-auto max-w-md rounded-lg bg-red-950 p-4 text-rose-50 shadow-lg" role="status">
          <p>Send her this:</p>
          <p className="select-all font-bold">{message}</p>
          <button className="mt-2 mr-4 underline cursor-pointer" onClick={() => navigator.clipboard.writeText(message).catch(() => {})}>Copy</button>
          <button className="underline cursor-pointer" onClick={() => setMessage("")}>Close</button>
        </div>
      )}
    </main>
  );
}
