# Day 4: Static Arrays vs. Dynamic Arrays (Contiguous RAM & Resizing Physics)

> **Topic:** Contiguous Memory Layout, Direct Address Math (`O(1)`), Shifting Costs (`O(N)`), `2×` Doubling Resize (`Amortized O(1)`), and Building a `DynamicArray` From Scratch  
> **Languages:** TypeScript & Java  
> **Phase:** 1 — Complexity & Linear Fundamentals  
> **Resources:** [📑 11-Slide Visual Carousel (PDF)](carousel.pdf) | [📘 Official Quiz Solutions & Proofs (PDF)](quiz_solutions.pdf) | [💻 TypeScript](dynamic_array.ts) | [☕ Java](DynamicArray.java)

---

## 1. First-Principles Anchor: Contiguous RAM Lockers

An Array is a **contiguous (side-by-side) block of RAM addresses** with zero gaps.
Because every element has the same byte width, the CPU calculates the exact RAM address of any index `i` in **1 single math step**:

$$\text{Address}(i) = \text{Base\_Address} + (i \times \text{Element\_Size}) \implies \mathbf{O(1)}$$

That single physical rule explains every superpower **and** weakness of Arrays:

| Operation | Time Complexity | Physical Reason |
| :--- | :---: | :--- |
| **Read / Update `arr[i]`** | `O(1)` | Direct address math (`Base + i × size`) |
| **Append at End `.push()`** | `O(1)* Amortized` | Writes into spare slot; rare `O(N)` spike only when full |
| **Delete from End `.pop()`** | `O(1)` | Decrements `length`; zero shifting needed |
| **Insert/Delete Start or Middle** | `O(N)` | Must shift all subsequent items to avoid gaps |
| **Unsorted Value Search** | `O(N)` | Must scan elements one by one |

---

## 2. Why `2×` Doubling Gives Amortized `O(1)` (And Why `+K` Fails!)

* **Growing by `+1` (or any constant `+10`):** Total copies = $1 + 2 + 3 + \dots + (N - 1) \implies \mathbf{O(N^2)}$ total ($\mathbf{O(N)}$ per push!).
* **Doubling (`2×`, or Java `ArrayList`'s `1.5×`):** Copies only happen at powers of 2 ($1 + 2 + 4 + 8 + \dots + N/2 < N$). Total work for $N$ pushes is $< 2N \implies \mathbf{O(1)}$ **Amortized** per push!
* **Space Complexity:** Dynamic Arrays keep up to $2N$ reserved slots (and briefly touch $3N$ during a resize copy) $\implies \mathbf{O(N)}$ Space.

---

## 3. Building a `DynamicArray` From Scratch

Both [dynamic_array.ts](dynamic_array.ts) (backed by fixed `Int32Array`) and [DynamicArray.java](DynamicArray.java) (backed by fixed `int[]`) implement:
* `get(i)` & `set(i, val)` in `O(1)`
* `push(val)` with automatic `2×` resizing (`O(1)` amortized)
* `pop()` in `O(1)`
* `insertAt(index, val)` demonstrating `O(N)` right-shifting
* Live benchmark proving why **`2×` doubling (`1,270` copies for `N = 1,000` from capacity 10)** destroys **`+10` additive resizing (`49,500` copies for `N = 1,000`)**!

---

## 4. The 3-Code Array Challenge

Calculate the **Time Complexity** of all 3 snippets before opening the proofs:
1. **Puzzle 1 (Index Jump vs. Value Search):** `arr[0]`, `arr[arr.length - 1]`, and `arr.includes(target)`.
2. **Puzzle 2 (The Reverse-Build Trap):** Calling `out.unshift(nums[i])` inside a `for` loop.
3. **Puzzle 3 `[BONUS BOSS LEVEL]` (The `+10` Resize Strategy):** Pushing `N` items into a custom array that grows by `+10` slots instead of `2×`.

👉 **Check full mathematical proofs:** [📘 quiz_solutions.pdf](quiz_solutions.pdf)
