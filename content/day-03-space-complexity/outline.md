# Content Blueprint & Slide-by-Slide Outline: Day 03

> **Day:** 03 of 100 (`#100DaysOfDSA`)  
> **Topic:** Space Complexity Demystified — Auxiliary Memory, Call Stack Frames & How to Calculate Memory  
> **Target Format:** 11-Slide LinkedIn Document (PDF Carousel, 1080×1350, Vercel Dark Theme, Visual RAM Bridge on Slide 2 + Custom Vector SVG Flowchart on Slide 3) + LinkedIn Caption  

---

## 📱 SLIDE-BY-SLIDE CONTENT BREAKDOWN (11 SLIDES)

### 📌 Slide 1: Cover (The Hook & First-Principles Anchor)
* **Header / Series Tag:** `⚡ DAY 03 OF 100` | `MEMORY ANALYSIS`
* **Main Headline:** Space Complexity Demystified: <span style="color:#0070f3;">How to Calculate RAM</span>
* **Subtitle:** Memory follows completely different rules than Time. Here is the visual mental model & 5-step Decision Tree senior engineers use to calculate Space Complexity.
* **Card 1 (Time vs. Space):** Time Accumulates (`+`) vs. Memory Reuses (`MAX` simultaneous RAM).
* **Card 2 (Overview):** RAM Overwrite vs. Push $\to$ Steps 1–5.
* **Footer:** `Ilyas • #100DaysOfDSA` | `Swipe for the RAM mental model → (1/11)`

---

### 📌 Slide 2: Visual Bridge — Overwrite (`O(1)`) vs. Push (`O(N)`) in RAM
* **Header / Series Tag:** `FIRST PRINCIPLES` | `THE RAM MENTAL MODEL`
* **Headline:** Same Loop, Different RAM: <span style="color:#10b981;">Overwrite</span> vs. <span style="color:#0070f3;">Push</span>
* **Visual SVG Comparison:**
  * **Left (`O(1)` Space):** `let sum = 0; for (let i = 0; i < n; i++) sum += i;` $\to$ **1 single RAM box** overwritten in-place (`0 → 1 → 3 → 6`). Even if $N = 1,000,000$, still 1 box!
  * **Right (`O(N)` Space):** `const list = []; for (let i = 0; i < n; i++) list.push(i);` $\to$ **N RAM boxes piling up** (`[0] [1] [2] ... [N-1]`). Memory grows with $N$!
* **Plain-English Glossary Card:**
  * **The Heap:** Storage warehouse where containers (`Array`, `Map`, `Set`, `Object`) live.
  * **The Call Stack:** Stacked sticky notes tracking active function calls (especially recursion).
* **Footer:** `Ilyas • #100DaysOfDSA` | `Swipe for the Master Decision Tree → (2/11)`

---

### 📌 Slide 3: 🌟 The Hero Slide (Cleaner Custom Vector SVG Decision Tree)
* **Header / Series Tag:** `THE MASTER ROADMAP` | `📌 SAVE THIS SLIDE`
* **Headline:** The Space Complexity <span style="color:#0070f3;">Decision Tree</span>
* **Visual Diagram:** Larger-text, spacious symmetrical inline vector SVG with true `YES`/`NO` decision diamonds for Heap Containers (Step 2) & Call Stack Depth (Step 3), simplified single-box Step 4 (`Reuse & Peak Rule: Take MAX, Not SUM!`), and Step 5 (`Dominance Filter`).
* **Footer:** `Ilyas • #100DaysOfDSA` | `Swipe Next for Step 1 → (3/11)`

---

### 📌 Slide 4: Step 1 — Input Space vs. Auxiliary Space
* In-place swap (`O(1)`) vs. copying into a new array (`O(N)`) + Senior Interview Tip on Output Space.
* **Footer:** `(4/11)`

---

### 📌 Slide 5: Step 2 — Heap Allocations & Hidden Memory Traps
* Fixed `new Array(26)` (`O(1)`) vs. 1D `Set` (`O(N)`) vs. 2D Grid (`O(N²)`) + `⚠️ Watch Out for Hidden Memory Allocations` (`str += char`, `.slice()`, `.map()`, `.filter()`, `.split()`, `[...arr]`).
* **Footer:** `(5/11)`

---

### 📌 Slide 6: Step 3 — The Call Stack Trap (Zero Prerequisites!)
* **Card 1 (Linear `n - 1` $\to O(N)$):** `factorial(n)` pushes $N$ active frames.
* **Card 2 (Halving `n / 2` $\to O(\log N)$):** Dead-simple 4-line `countHalves(n)` (`16 → 8 → 4 → 2 → 1` = 5 frames!) — zero unintroduced Binary Search prerequisites!
* **Golden Rule:** Recursion Space = Maximum Call Stack Depth, NOT total calls.
* **Footer:** `(6/11)`

---

### 📌 Slide 7: Step 4 — The Reuse & Peak Rule (`MAX`, Not `SUM`)
* Loop local variable reuse (`O(1)`), sequential function calls (`MAX(A, B)`), and the Fibonacci Paradox (`O(2^N)` Time, yet `O(N)` Space).
* **Footer:** `(7/11)`

---

### 📌 Slide 8: Step 5 — Dominance Filter & The Time-Space Tradeoff
* Combining simultaneously alive Heap + Stack (`N² + N → O(N²)`) + Brute Force (`O(N²)` Time / `O(1)` Space) vs. Hash Set (`O(N)` Time / `O(N)` Space).
* **Footer:** `(8/11)`

---

### 📌 Slide 9: 🔥 Live End-to-End Walkthrough (`analyzeScores`)
* Fixed `new Array(26)` (`O(1)`), dynamic `Set` (`O(N)`), reused loop variable `normalized` (`O(1)`), and recursive `countHalves` (`O(log N)`) $\implies 26 + N + 1 + \log N \to \mathbf{O(N)}$.
* **Footer:** `(9/11)`

---

### 📌 Slide 10: Practice Time — 3 Tricky Memory Puzzles
* **Puzzle 1:** `sumPairs(n)` — Loop variable reuse (`O(1)`).
* **Puzzle 2:** `sumToN(n)` — Invisible Call Stack (`O(N)`).
* **Puzzle 3 `[BONUS BOSS LEVEL]`:** `splitAndCount(arr)` with `arr.slice(0, mid)` + hint (`N/2 + N/4 + ... = O(N)`).
* **Footer:** `(10/11)`

---

### 📌 Slide 11: Outro & Evergreen CTA
* **Card 1:** 📘 `quiz_solutions.pdf` on GitHub.
* **Card 2:** 💻 TypeScript & Java dual implementations (`github.com/milyasbpa/100-days-of-dsa`).
* **Card 3 (Evergreen CTA):** 🚀 Follow the `#100DaysOfDSA` Journey (`Save • Repost • Follow`).
* **Footer:** `(11/11)`
