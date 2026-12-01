# Day 2: How to Calculate Time Complexity Line by Line (5-Step Decision Tree)

> **Topic:** The 5-Step Top-Down Decision Tree for Calculating Time Complexity & The 3-Code Interview Challenge  
> **Languages:** TypeScript & Java  
> **Phase:** 1 — Complexity & Linear Fundamentals  
> **Resources:** [📑 10-Slide Visual Carousel (PDF)](carousel.pdf) | [📘 Official Quiz Solutions & Proofs (PDF)](quiz_solutions.pdf) | [💻 TypeScript](calculate_big_o.ts) | [☕ Java](CalculateBigO.java)

---

## 1. First-Principles Anchor: Stop Guessing

Time Complexity is **NOT** clock time (milliseconds). It is counting the **fundamental operations** executed by the CPU as input size $N$ scales towards infinity ($N \to \infty$).

Senior engineers don't stare at inner loops first—they scan code from the **outside in** using a 5-step Top-Down Decision Tree.

---

## 2. The 5-Step Top-Down Decision Tree

```mermaid
flowchart TD
    Start["STEP 1: Dynamic Inputs<br/>(1 input = N | 2 inputs = A & B)"] --> Step2{"STEP 2: Are There Loops?<br/>(or hidden .sort / recursion)"}

    Step2 -- "NO" --> O1["🟢 O(1) Constant<br/>(Direct math, index, hash map)"]
    Step2 -- "YES" --> Step3["STEP 3: Outer / Sequential Loops<br/>ADD (+) them up: N + N = 2N or A + B"]

    Step3 --> Step4{"STEP 4: Inner Child Loop<br/>inside any loop?"}

    Step4 -- "NO (Flat)" --> SeqOnly["Sequential Only<br/>O(N) or O(A + B)"]
    Step4 -- "YES (Nested)" --> C1["Pointer NEVER Resets<br/>Two Pointers → O(N) Amortized"]
    Step4 -- "YES (Nested)" --> C2["Resets + Halves (/ 2)<br/>temp = floor(temp / 2) → O(N log N)"]
    Step4 -- "YES (Nested)" --> C3["Resets to 0 (No Halve)<br/>Full Nested → O(N²) or O(A × B)"]

    SeqOnly --> Step5["STEP 5: Dominance Filter<br/>1. Drop Constants: 2N → O(N)<br/>2. Keep Heaviest Term: N² + N → O(N²)"]
    C1 --> Step5
    C2 --> Step5
    C3 --> Step5

    Step5 --> Done["✅ Final Big-O Calculated!"]
    O1 --> Done
```

### Step 1: Check Dynamic Inputs (Function Signature)
* **1 dynamic input** $\to$ Label as **$N$**.
* **2 separate inputs** (`arrA`, `arrB`) $\to$ Label as **$A$ and $B$**. *(Trap: Never assume $A = B$ unless stated!)*

### Step 2: Are There Loops? (The $O(1)$ Base Check)
* Direct arithmetic, array index lookup (`arr[0]`), and hash map lookups (`map.get(id)`) run in **$O(1)$**.
* **⚠️ Watch Out for Hidden Loops & Recursion:**
  * **Built-in Methods:** Calling `.sort()` ($O(N \log N)$), `.includes()`, or `.slice()` ($O(N)$) runs hidden loops under the hood.
  * **Recursion:** Recursive calls create a Call Stack loop (covered in depth in upcoming days).

### Step 3: Outer / Sequential Loops — ADD (+)
When one loop finishes completely before the next starts, **add** their operations:
```typescript
for (const a of arrA) { /* Runs A times */ }
for (const b of arrB) { /* Runs B times */ }
// Total = O(A + B) — NEVER multiply sequential loops!
```

### Step 4: Inner Child Loops — The 3 Concrete Cases
1. **Pointer NEVER Resets (Two Pointers) $\to O(N)$ Amortized:**
   ```typescript
   let j = 0; // Declared outside outer loop!
   for (let i = 0; i < n; i++) {
     while (j < n && arr[j] - arr[i] <= 5) {
       j++;
     }
   }
   // j only moves forward from 0 to N ONCE across the entire run: N + N = 2N -> O(N).
   ```
2. **Child Loop Halves (`/ 2`) $\to O(N \log N)$:**
   ```typescript
   for (let i = 0; i < n; i++) {
     let temp = n;
     while (temp > 1) {
       temp = Math.floor(temp / 2); // Cuts space in half -> log N
     }
   }
   // Outer (N) × Inner (log N) = O(N log N)
   ```
3. **Resets to 0 & Steps 1-by-1 $\to O(N^2)$ (or $O(A \times B)$):**
   ```typescript
   for (let i = 0; i < n; i++) {
     for (let j = 0; j < n; j++) {
       console.log(i, j);
     }
   }
   ```

### Step 5: Dominance Filter
* Drop constant multipliers: $2N \to O(N)$ (both grow linearly).
* Drop non-dominant terms: $N^2 + N + 1 \to O(N^2)$ (*Mansion vs. Parking Ticket metaphor*).

---

## 3. Live End-to-End Walkthrough

```typescript
function processMetrics(data: number[]): void {
    const n = data.length;
    if (n === 0) return;                 // [Line A] O(1) guard check

    for (let i = 0; i < n; i++) {        // [Line B] Flat sequential loop (+N)
        console.log(data[i]);
    }

    for (let i = 0; i < n; i++) {        // [Line C] Nested outer loop
        for (let j = 0; j < n; j++) {    // [Line D] Resets to 0 (+N²)
            console.log(data[i], data[j]);
        }
    }
}
// Raw Total: 1 + N + N²  =>  Dominance Filter  =>  O(N²)
```

---

## 4. The 3-Code Interview Challenge

Try calculating the Big-O of these 3 puzzles before checking the official proofs:

1. **Puzzle 1 (The Shrinking Triangle):** `for (i = 0..n)` with `for (j = i..n)`
2. **Puzzle 2 (While Inside For Loop):** `let j = 0` outside, `while (j < n && arr[j] - arr[i] <= 5) j++`
3. **Puzzle 3 `[BONUS BOSS LEVEL]` (The Shrinking Work Loop):** `while (n > 1)` with `for (i = 0..n)` and `n = Math.floor(n / 2)`

👉 **Check full mathematical proofs (Gauss summation, Amortized analysis, and Geometric Series):** [📘 quiz_solutions.pdf](quiz_solutions.pdf)
