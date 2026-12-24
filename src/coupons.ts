// EDIT YOUR TICKETS HERE.
// Add: copy a line. Replace: change the words or emoji. Remove: delete the line.
// Give every ticket a different title. unlimited: true means he can use it again and again.
export type Coupon = { emoji: string; title: string; unlimited?: boolean };

export const coupons: Coupon[] = [
  { emoji: "💋", title: "Free kisses", unlimited: true },
  { emoji: "🍿", title: "Movie night" },
  { emoji: "🏳️", title: "Fine, you win this argument" },
  { emoji: "🤗", title: "Free hugs", unlimited: true },
  { emoji: "💆🏾‍♂️", title: "Back massage", unlimited: true },
  { emoji: "🖼️", title: "Museum date" },
  { emoji: "🍝", title: "Romantic dinner" },
  { emoji: "🌙", title: "Evening walk" },
  { emoji: "📸", title: "Take a picture (we hardly take any)" },
  { emoji: "👑", title: "You pick, no complaints" },
  { emoji: "✨", title: "Customize? Pay the customization fee 💋", unlimited: true },
];
