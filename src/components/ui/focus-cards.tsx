"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: Card;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <button
      type="button"
      onClick={card.onClick}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered(index)}
      onBlur={() => setHovered(null)}
      className={cn(
        "rounded-lg relative overflow-hidden h-60 md:h-96 w-full cursor-pointer transition-all duration-300 ease-out",
        index % 2 ? "bg-rose-200 text-red-950" : "bg-red-700 text-rose-50",
        card.used && "grayscale opacity-70",
        hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
      )}
    >
      {card.src && (
        <img src={card.src} alt="" className="object-cover absolute inset-0 h-full w-full" />
      )}
      <span
        className={cn(
          "absolute inset-4 flex items-center justify-center rounded-md border-2 border-dashed border-current p-3 text-2xl font-bold uppercase",
          card.src && "bg-black/40 text-white"
        )}
      >
        {card.title}
      </span>
      <span
        className={cn(
          "absolute inset-0 bg-black/50 flex items-end justify-center py-8 px-4 transition-opacity duration-300",
          hovered === index ? "opacity-100" : "opacity-0"
        )}
      >
        <span className="text-xl md:text-2xl font-medium text-neutral-50">{card.label}</span>
      </span>
    </button>
  )
);

Card.displayName = "Card";

type Card = {
  title: string;
  label: string;
  src?: string;
  used?: boolean;
  onClick: () => void;
};

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
