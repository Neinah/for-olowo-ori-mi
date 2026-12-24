import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { RevealText } from "@/components/ui/text-reveal-card";
import { Vortex } from "@/components/ui/vortex";
import { cn } from "@/lib/utils";
import { coupons } from "./coupons";

const button = "rounded-full px-8 py-3 font-fancy text-lg italic cursor-pointer active:scale-95 transition";

// YOUR LETTER AND SONG: edit them here
const LETTER = "I hope we get to spend many many more Christmases together my lover, in love, care, fights, or what may come. Merry Christmas Professor Obed ❤️";
const SONG = "https://www.youtube.com/embed/32lDOC3LSW8?autoplay=1&playsinline=1"; // LOML by Savy Henry

function HeartBurst() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 36 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute top-1/2 left-1/2 text-3xl"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{
            x: Math.cos(i * 2.4) * (60 + (i % 6) * 35),
            y: Math.sin(i * 2.4) * (80 + (i % 7) * 45),
            opacity: 0,
            scale: 1.3,
          }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        >
          {["❤️", "💖", "💕", "💗"][i % 4]}
        </motion.span>
      ))}
    </div>
  );
}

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
    <Vortex className="flex min-h-svh flex-col items-center justify-center px-4 py-8 text-center text-rose-50">
      <div className="flex w-full max-w-lg flex-col items-center gap-5 rounded-3xl bg-red-950/70 px-4 py-8 backdrop-blur-sm">
        <h1 className="font-fancy text-4xl font-extrabold italic md:text-6xl">
          <RevealText text="Merry Christmas MY LOVE, OLOWO ORI MI" />
        </h1>
        <p className="font-script text-2xl">
          <RevealText delay={1} text="I wanna share the spirit of love and warmth in my heart... yes, coded." />
        </p>
        {said ? (
          <>
            <p className="font-script text-3xl font-bold text-pink-200" role="status">
              <RevealText key={said} text={said === "no" ? "Psycheeee it's a yes 😘" : "Mwah 😘"} />
            </p>
            <button className={cn(button, "bg-rose-50 text-red-800")} onClick={onDone}>Open your gift 🎁</button>
            <button className="cursor-pointer underline" onClick={() => setSaid(null)}>← Ask me again</button>
          </>
        ) : (
          <>
            <p className="font-fancy text-3xl italic">
              <RevealText delay={2} text="Kiss? 💋" />
            </p>
            <div className="flex gap-4">
              <button className={cn(button, "bg-pink-500 text-white")} onClick={() => setSaid("yes")}>Yes</button>
              <button className={cn(button, "border-2 border-pink-300")} onClick={() => setSaid("no")}>No</button>
            </div>
          </>
        )}
      </div>
    </Vortex>
  );
}

export default function App() {
  const [opened, setOpened] = useState(location.hash === "#gift");
  const [used, setUsed] = useState(load);
  const [picked, setPicked] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState(0);
  const [letter, setLetter] = useState(false);

  // lets the phone's back button return to the front page
  useEffect(() => {
    const sync = () => {
      setOpened(location.hash === "#gift");
      setPicked(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  if (!opened) return <Opening onDone={() => (location.hash = "gift")} />;

  function change(title: string, by: number) {
    const next = { ...used, [title]: Math.max(0, (used[title] ?? 0) + by) };
    setUsed(next);
    setCopied(false);
    if (by > 0) setBurst(Date.now());
    try {
      localStorage.setItem("coupons", JSON.stringify(next));
    } catch {}
  }

  return (
    <main className="min-h-svh bg-gradient-to-b from-pink-100 to-rose-200 px-4 py-6 text-center text-red-950">
      <MotionConfig reducedMotion="user">
        {burst > 0 && <HeartBurst key={burst} />}
      </MotionConfig>
      <div className="mx-auto max-w-3xl">
        <a href="#" className="block text-left font-fancy italic underline">← Back</a>
        <h1 className="mt-3 font-fancy text-4xl font-extrabold italic text-red-700">
          <RevealText text="Your love coupons 💌" />
        </h1>
        <p className="mb-6 font-script text-2xl">
          <RevealText delay={0.8} text="Pick a mystery ticket..." />
        </p>

        <iframe
          className="mx-auto mb-5 aspect-video w-full max-w-sm rounded-2xl"
          src={SONG}
          title="LOML by Savy Henry"
          allow="autoplay; encrypted-media"
        />

        <div className="grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-3">
          {coupons.map(({ emoji, title, unlimited }, i) => {
            const open = picked === title;
            const count = used[title] ?? 0;
            const spent = count > 0 && !unlimited;
            return (
              <div
                key={title}
                className={cn(
                  "relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-2 shadow-md transition duration-300",
                  i % 3 === 0 ? "border-rose-200 bg-red-700 text-rose-50" : i % 3 === 1 ? "border-red-400 bg-pink-300 text-red-950" : "border-pink-100 bg-rose-600 text-white",
                  open && "col-span-2 ring-4 ring-red-900 md:col-span-1"
                )}
              >
                {open ? (
                  <>
                    <span className="text-5xl">{emoji}</span>
                    <span className="font-script text-2xl font-bold">
                      <RevealText text={title} />
                    </span>
                    {spent ? (
                      <span className="font-fancy italic">Redeemed ✓</span>
                    ) : (
                      <button className={cn(button, "mt-2 bg-white px-6 py-2 text-red-800")} onClick={() => change(title, 1)}>
                        Redeem
                      </button>
                    )}
                    {count > 0 && (
                      <>
                        <span className="mt-2 text-sm">{unlimited ? `Used ${count}×. ` : ""}Send her this:</span>
                        <span className="select-all font-script text-lg font-bold">I'm redeeming my coupon: {title} {emoji}</span>
                        <span className="flex gap-4 text-sm">
                          <button className="cursor-pointer underline" onClick={() => navigator.clipboard.writeText(`I'm redeeming my coupon: ${title} ${emoji}`).then(() => setCopied(true), () => {})}>
                            {copied ? "Copied ✓" : "Copy"}
                          </button>
                          <a className="font-bold underline" href={`https://wa.me/?text=${encodeURIComponent(`I'm redeeming my coupon: ${title} ${emoji}`)}`} target="_blank" rel="noreferrer">WhatsApp her 💬</a>
                          <button className="cursor-pointer underline" onClick={() => change(title, -1)}>Undo</button>
                        </span>
                      </>
                    )}
                    <button className="mt-2 cursor-pointer text-sm underline" onClick={() => setPicked(null)}>← Hide</button>
                  </>
                ) : (
                  <button
                    aria-label={`Open mystery ticket ${i + 1}`}
                    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center"
                    onClick={() => { setPicked(title); setCopied(false); }}
                  >
                    <span aria-hidden className="pointer-events-none select-none px-2 blur-md">
                      <span className="block text-5xl">{emoji}</span>
                      <span className="block font-script text-xl font-bold">{title}</span>
                    </span>
                    <span className="absolute bottom-3 rounded-full bg-black/40 px-3 py-1 font-fancy text-sm italic text-white">
                      {spent ? "Redeemed ✓" : "Tap to peek 👀"}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md">
          {letter ? (
            <div className="rounded-2xl bg-white p-6 shadow-lg">
              <p className="font-script text-2xl font-bold">
                <RevealText text={LETTER} />
              </p>
              <button className="mt-3 cursor-pointer underline" onClick={() => setLetter(false)}>Close</button>
            </div>
          ) : (
            <button className={cn(button, "bg-red-700 text-white shadow-lg")} onClick={() => setLetter(true)}>
              A letter for you 💌
            </button>
          )}
        </div>

        <p className="mx-auto mt-10 max-w-md font-script text-2xl">
          <RevealText text="PS: I wanted to use our pictures but figured we had none together 🥺" />
        </p>
      </div>
    </main>
  );
}
