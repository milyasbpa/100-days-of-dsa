/**
 * Day 02: How to Calculate Time Complexity Line by Line (5-Step Decision Tree)
 * Language: TypeScript
 *
 * Demonstrating all 5 Steps + Live Walkthrough + The 3 Interview Puzzles (Slide 9):
 * - Step 1 & 2: Dynamic Inputs & O(1) Constant Base Check
 * - Step 3: Outer / Sequential Loops (ADD +) -> O(A + B)
 * - Step 4: Inner Child Loops (3 Concrete Cases: O(N) Amortized, O(N log N), O(N^2))
 * - Step 5: Dominance Filter & Live Walkthrough (`processMetrics`) -> O(N^2)
 * - Puzzle 1: The Shrinking Triangle -> O(N^2)
 * - Puzzle 2: While Inside For Loop  -> O(N) Amortized
 * - Puzzle 3 [BONUS BOSS LEVEL]: The Shrinking Work Loop -> O(N)
 */

// Step 3: Sequential Loops ADD -> O(A + B)
export function step3Sequential<T, U>(arrA: T[], arrB: U[]): number {
    let ops = 0;
    for (const _a of arrA) { ops++; } // Runs A times
    for (const _b of arrB) { ops++; } // Runs B times
    return ops; // Total = O(A + B)
}

// Step 4 (Case 2): Nested Loop with Inner Halving -> O(N log N)
export function step4HalvingNested(n: number): number {
    let ops = 0;
    for (let i = 0; i < n; i++) {
        let temp = n;
        while (temp > 1) {
            temp = Math.floor(temp / 2); // Cuts in half: log N
            ops++;
        }
    }
    return ops; // Outer (N) * Inner (log N) = O(N log N)
}

// Step 4 (Case 3): Full Nested Loops -> O(A * B)
export function step4FullNested<T, U>(arrA: T[], arrB: U[]): number {
    let ops = 0;
    for (let i = 0; i < arrA.length; i++) {
        for (let j = 0; j < arrB.length; j++) {
            ops++; // Runs A * B times
        }
    }
    return ops;
}

// Slide 8 Live Walkthrough: Multi-Part Function -> O(1 + N + N^2) = O(N^2)
export function processMetrics(data: number[]): number {
    const n = data.length;
    if (n === 0) return 0; // [Line A] O(1) guard check

    let ops = 1;
    for (let i = 0; i < n; i++) { // [Line B] Flat sequential loop (+N)
        ops++;
    }

    for (let i = 0; i < n; i++) {     // [Line C] Nested outer loop
        for (let j = 0; j < n; j++) { // [Line D] Nested inner child loop (+N^2)
            ops++;
        }
    }
    return ops; // 1 + N + N^2 -> O(N^2)
}

// --- THE 3 LINKEDIN INTERVIEW PUZZLES (SLIDE 9) ---

// Puzzle 1: The Shrinking Triangle (Gauss Summation) -> O(N^2)
export function puzzle1ShrinkingTriangle(n: number): number {
    let count = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
            count++; // N + (N-1) + ... + 1 = N*(N+1)/2 = O(N^2)
        }
    }
    return count;
}

// Puzzle 2: While Loop Inside For Loop (Two Pointers) -> O(N) Amortized
export function puzzle2WhileInsideFor(arr: number[]): number {
    let count = 0;
    let j = 0; // Declared OUTSIDE the outer loop and never resets!
    for (let i = 0; i < arr.length; i++) {
        while (j < arr.length && arr[j] - arr[i] <= 5) {
            j++; // Moves forward from 0 to N ONCE across entire run
            count++;
        }
    }
    return count; // Total pointer advances <= 2N -> O(N) Amortized
}

// Puzzle 3 [BONUS BOSS LEVEL]: The Shrinking Work Loop (Geometric Series) -> O(N)
export function puzzle3ShrinkingWorkLoop(n: number): number {
    let ops = 0;
    let current = n;
    while (current > 1) {
        for (let i = 0; i < current; i++) {
            ops++;
        }
        current = Math.floor(current / 2); // N + N/2 + N/4 + ... = 2N -> O(N)
    }
    return ops;
}

// Demo Execution (Works on Node 22+ native TS, tsx, and ts-node)
const isDirectRun =
    (typeof require !== 'undefined' && require.main === module) ||
    (typeof process !== 'undefined' && process.argv[1]?.endsWith('calculate_big_o.ts'));

if (isDirectRun) {
    console.log("⚡ Day 2 TypeScript Demo (5-Step Decision Tree):");
    console.log("Step 4 Halving Nested (N=16):", step4HalvingNested(16), "ops (16 * 4 = 64 = O(N log N))");
    console.log("Live Walkthrough processMetrics (N=10):", processMetrics(Array(10).fill(1)), "ops (1 + 10 + 100 = 111 = O(N^2))");
    console.log("Puzzle 1 Shrinking Triangle (N=10):", puzzle1ShrinkingTriangle(10), "ops (55 = O(N^2))");
    console.log("Puzzle 2 While Inside For ([1,2,4,7,10,15]):", puzzle2WhileInsideFor([1, 2, 4, 7, 10, 15]), "j-increments (<= N = O(N))");
    console.log("Puzzle 3 [BOSS] Shrinking Work (N=1000):", puzzle3ShrinkingWorkLoop(1000), "ops (~2000 = O(N))");
}
