# Day 3: Space Complexity Demystified (Auxiliary Memory & Call Stack)

> **Topic:** The 5-Step Space Complexity Decision Tree, Call Stack Frames, Memory Reuse & The 3-Code Memory Challenge  
> **Languages:** TypeScript & Java  
> **Phase:** 1 — Complexity & Linear Fundamentals  
> **Resources:** [📑 11-Slide Visual Carousel (PDF)](carousel.pdf) | [📘 Official Quiz Solutions & Proofs (PDF)](quiz_solutions.pdf) | [💻 TypeScript](space_complexity.ts) | [☕ Java](SpaceComplexity.java)

---

## 1. First-Principles Anchor: Why Memory != Time

* **Time accumulates (`+`):** You can never get spent seconds back. Sequential tasks add up.
* **Memory frees & reuses (`MAX`):** RAM slots and Call Stack frames are recycled the moment a scope or function exits. Space Complexity measures **PEAK simultaneous RAM** alive at the exact same instant.

---

## 2. The 5-Step Space Complexity Decision Tree

```mermaid
flowchart TD
    Start["STEP 1: Separate Input vs. Auxiliary Space<br/>Ignore input size — count EXTRA RAM your code allocates"] --> Step2{"STEP 2: Dynamic Heap<br/>containers?"}

    Step2 -- "NO (Primitives / int[26])" --> HeapO1["🟢 Heap: O(1)<br/>(Watch .slice / str += char!)"]
    Step2 -- "YES (Grows with N)" --> HeapDyn["🔵 Heap: O(N) / O(N²)<br/>(1D Array/Map or 2D Grid)"]

    HeapO1 --> Step3{"STEP 3: Uses Recursion?<br/>(Call Stack Frames)"}
    HeapDyn --> Step3

    Step3 -- "NO (Iterative)" --> StackO1["🟢 Stack: O(1)"]
    Step3 -- "YES (Recursive)" --> StackRec["🟣 Stack: O(log N) / O(N)<br/>(Peak Stack Depth)"]

    StackO1 --> Step4["STEP 4: Reuse & Peak Rule (MAX, not SUM)<br/>Loop local vars O(1) | Sequential calls MAX(A,B) | Fibonacci O(N) Space"]
    StackRec --> Step4

    Step4 --> Step5["STEP 5: Dominance Filter<br/>Combine Peak Heap + Peak Stack → Drop constants & weak terms"]
    Step5 --> Done["✅ Final Auxiliary Space Calculated!"]
```

### Quick Rules Summary
1. **Step 1 (Auxiliary Space):** Count only extra working memory *your* algorithm allocates (ignore input size; clarify Output Space with interviewers).
2. **Step 2 (Heap Allocations):** Fixed arrays (`new Array(26)`) are $O(1)$, 1D arrays/maps are $O(N)$, 2D matrices are $O(N^2)$. **Watch hidden copies:** `str += char` in a loop, `.slice()`, `.map()`, `.filter()`, `.split()`, and `[...arr]`.
3. **Step 3 (Call Stack Trap):** Recursion uses RAM even with zero arrays! Space = **Maximum Call Stack Depth** ($O(N)$ linear, $O(\log N)$ halving).
4. **Step 4 (Reuse & Peak Rule):** Reused loop variables stay $O(1)$; sequential calls take $\max(A, B)$; recursive Fibonacci takes $O(2^N)$ Time yet only **$O(N)$ Space** because frames pop before the right branch begins.
5. **Step 5 (Dominance Filter):** Combine simultaneously alive Peak Heap + Peak Stack, drop constants ($2N \to N$), and keep the heaviest term ($N^2 + N \to O(N^2)$).

---

## 3. Live End-to-End Walkthrough

```typescript
function analyzeScores(scores: number[]): number {
  const freq = new Array(26).fill(0);     // [Line A] Fixed 26 slots -> O(1)
  const unique = new Set<number>();       // [Line B] Up to N items -> O(N)

  for (let i = 0; i < scores.length; i++) {
    let normalized = scores[i] % 26;      // [Line C] Reuses 1 slot -> O(1)
    freq[normalized]++;
    unique.add(scores[i]);
  }

  return countHalves(scores.length);      // [Line D] Recursive n/2 -> O(log N) stack
}
// Peak RAM: 26 + N + 1 + log N  =>  O(N) Auxiliary Space!
```

---

## 4. The 3-Code Memory Challenge

Calculate the **Auxiliary Space Complexity** (ignore input):
1. **Puzzle 1 (The Loop Allocation Illusion):** `sumPairs(n)` declaring `const pairSum` inside a loop of $N$.
2. **Puzzle 2 (The Invisible Call Stack):** Recursive `sumToN(n)` with zero arrays.
3. **Puzzle 3 `[BONUS BOSS LEVEL]` (The Halving Copy Trap):** Recursive `splitAndCount(arr)` passing `arr.slice(0, mid)`.

👉 **Check full Call Stack traces & geometric heap proofs:** [📘 quiz_solutions.pdf](quiz_solutions.pdf)
