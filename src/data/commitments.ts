// Accepted production commitments in the sample region (fictional).
// [farmerId, kopdesId (the ordering Kopdes), ingredientId, weeks, kg per week]
// Weeks are planning weeks (1 = next week). Every row respects the 30% fairness cap.
// Commitments run over the whole 8-week window, so every planning week has supply behind it.
// Eggs for Kopdes Sumbangsari are deliberately short from week 3 on (62% covered in weeks 4 to 8):
// that gap is what the sample region lets people resolve.

const W = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const ODD = [1, 3, 5, 7];
const EVEN = [2, 4, 6, 8];

export type SeedCommitment = [farmerId: string, kopdesId: string, ingredientId: string, weeks: number[], kgPerWeek: number];

const S = "kd-sumbangsari";
const K = "kd-karangmulya";

export const SEED_COMMITMENTS: SeedCommitment[] = [
  // Kopdes Sumbangsari
  ["f-sri", S, "eggs", W(1, 8), 75],
  ["f-wati", S, "eggs", W(1, 8), 55],
  ["f-ratna", S, "eggs", W(1, 8), 40],
  ["f-darto", S, "eggs", [1, 2], 50],
  ["f-joko", S, "chicken", W(1, 8), 115],
  ["f-eko", S, "chicken", W(1, 8), 105],
  ["f-slamet", S, "chicken", W(1, 8), 120],
  ["f-bayu", S, "catfish", ODD, 55],
  ["f-rina", S, "catfish", ODD, 50],
  ["f-agus", S, "catfish", ODD, 45],
  ["f-tini", S, "catfish", ODD, 35],
  ["f-agus", S, "tilapia", EVEN, 45],
  ["f-bayu", S, "tilapia", EVEN, 41],
  ["f-dimas", S, "tilapia", EVEN, 41],
  ["f-yanti", S, "tilapia", EVEN, 34],
  ["f-joko", S, "rice", W(1, 8), 245],
  ["f-slamet", S, "rice", W(1, 8), 245],
  ["f-agus", S, "rice", W(1, 8), 230],
  ["f-ratna", S, "tempe", W(1, 8), 60],
  ["f-rina", S, "tempe", W(1, 8), 55],
  ["f-tini", S, "tempe", W(1, 8), 55],
  ["f-sri", S, "spinach", W(1, 8), 85],
  ["f-wati", S, "spinach", W(1, 8), 70],
  ["f-rina", S, "spinach", W(1, 8), 75],
  ["f-tini", S, "spinach", W(1, 8), 70],
  ["f-wati", S, "kangkung", W(1, 8), 58],
  ["f-eko", S, "kangkung", W(1, 8), 50],
  ["f-bayu", S, "kangkung", W(1, 8), 55],
  ["f-tini", S, "kangkung", W(1, 8), 35],
  // Rainy-season harvest peak: extra water spinach offered for week 6.
  ["f-rina", S, "kangkung", [6], 58],
  ["f-darto", S, "bananas", W(1, 8), 70],
  ["f-sri", S, "bananas", W(1, 8), 90],
  ["f-eko", S, "bananas", W(1, 8), 120],
  ["f-slamet", S, "bananas", W(1, 8), 50],
  ["f-joko", S, "bananas", W(1, 8), 100],

  // Kopdes Karangmulya
  ["f-supri", K, "chicken", W(1, 8), 70],
  ["f-parman", K, "chicken", W(1, 8), 70],
  ["f-supri", K, "rice", W(1, 8), 145],
  ["f-parman", K, "rice", W(1, 8), 145],
  ["f-ningsih", K, "rice", W(1, 8), 145],
  ["f-yanti", K, "eggs", W(1, 8), 45],
  ["f-parman", K, "eggs", W(1, 8), 45],
  ["f-lestari", K, "eggs", W(1, 8), 40],
  ["f-yanti", K, "tilapia", EVEN, 26],
  ["f-dimas", K, "tilapia", EVEN, 26],
  ["f-supri", K, "tilapia", EVEN, 26],
  ["f-dimas", K, "catfish", ODD, 30],
  ["f-supri", K, "catfish", ODD, 30],
  ["f-lestari", K, "catfish", ODD, 30],
  ["f-ningsih", K, "spinach", W(1, 8), 50],
  ["f-lestari", K, "spinach", W(1, 8), 50],
  ["f-yanti", K, "spinach", W(1, 8), 35],
  ["f-supri", K, "spinach", W(1, 8), 45],
  ["f-ningsih", K, "carrots", W(1, 8), 23],
  ["f-dimas", K, "carrots", W(1, 8), 20],
  ["f-lestari", K, "carrots", W(1, 8), 20],
  ["f-dimas", K, "long_beans", W(1, 8), 19],
  ["f-ningsih", K, "long_beans", W(1, 8), 19],
  ["f-lestari", K, "long_beans", W(1, 8), 19],
  ["f-yanti", K, "oranges", W(1, 8), 85],
  ["f-lestari", K, "oranges", W(1, 8), 85],
  ["f-parman", K, "oranges", W(1, 8), 85],
  ["f-ningsih", K, "oranges", W(1, 8), 85],
];
