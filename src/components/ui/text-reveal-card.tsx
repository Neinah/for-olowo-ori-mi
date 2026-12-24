import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Text reveal effect: faint text underneath, bright text wipes across with a glowing line.
// It plays by itself (phones have no hover). Tap the text to replay it.
export function RevealText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0 : 1.4, delay: reduce || run ? 0 : delay, ease: "easeInOut" as const };

  return (
    <span className={cn("relative block px-1 py-1", className)} onClick={() => setRun(run + 1)}>
      <span aria-hidden className="block opacity-20">{text}</span>
      <motion.span
        key={`text-${run}`}
        className="absolute inset-0 block px-1 py-1"
        initial={{ clipPath: "inset(-20% 100% -20% 0)" }}
        animate={{ clipPath: "inset(-20% 0% -20% 0)" }}
        transition={transition}
      >
        {text}
      </motion.span>
      {!reduce && (
        <motion.span
          key={`line-${run}`}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-1 bg-gradient-to-b from-transparent via-pink-400 to-transparent"
          initial={{ left: "0%", opacity: 1 }}
          animate={{ left: "100%", opacity: 0 }}
          transition={transition}
        />
      )}
    </span>
  );
}
