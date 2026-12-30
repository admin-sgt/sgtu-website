/** The arithmetic of a merit waiver, used by the page as built and by the slider in the browser. */
export const slabs = [{ from: 90, marks: "90% and above", off: 100 }, { from: 80, marks: "80 to 89.99%", off: 50 }, { from: 70, marks: "70 to 79.99%", off: 25 }];
export const start = 84;
export const rate = (marks: number) => slabs.find((s) => marks >= s.from)?.off ?? 0;
export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
/** What each year costs. `split` is how the policy spreads the waiver: [0.5, 0.25, 0.25] takes half of it off year one. */
export const bill = (fee: number, split: number[], off: number) => split.map((s) => { const less = (fee * s * off) / 100; return { less, pay: fee - less, share: 100 - s * off }; });
/** The result in one sentence. */
export const total = (fee: number, split: number[], off: number) => {
  const full = fee * split.length, pay = bill(fee, split, off).reduce((sum, y) => sum + y.pay, 0), over = split.length > 1 ? `Over ${["", "", "two", "three"][split.length]} years` : "For the year";
  if (!off) return `${over} the tuition is ${rupees(full)}. Merit waivers begin at 70%; the other waivers do not depend on marks.`;
  return pay ? `${over} you pay ${rupees(pay)} instead of ${rupees(full)}.` : `${over} you pay no tuition, instead of ${rupees(full)}.`;
};
