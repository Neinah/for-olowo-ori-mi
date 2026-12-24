// EDIT YOUR TICKETS HERE.
// Add: copy a line. Replace: change the words. Remove: delete the line.
// unlimited: true  -> he can use it again and again
// src: "photo.jpg" -> optional picture (put the file in a folder called public)
export type Coupon = { title: string; unlimited?: boolean; src?: string };

export const coupons: Coupon[] = [
  { title: "Free kisses", unlimited: true },
  { title: "Movie night" },
  { title: "Fine, you win this argument" },
  { title: "Free hugs", unlimited: true },
  { title: "Back massage", unlimited: true },
  { title: "Museum date" },
  { title: "Romantic dinner" },
  { title: "Evening walk" },
  { title: "Take a picture (we hardly take any)" },
  { title: "You pick, no complaints" },
];
