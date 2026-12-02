/**
 * Day 03: Space Complexity Demystified (Auxiliary Memory & Call Stack)
 * Language: TypeScript
 *
 * Demonstrating all 5 Steps + Live Walkthrough + The 3 Memory Puzzles (Slide 9):
 * - Step 1: In-Place O(1) vs. Copy O(N) Auxiliary Space
 * - Step 2: Fixed Array O(1) vs. 1D Set O(N) vs. 2D Grid O(N^2)
 * - Step 3: Call Stack Depth — Linear O(N) vs. Halving O(log N)
 * - Step 4: Memory Reuse & The Fibonacci Paradox (O(2^N) Time, O(N) Space)
 * - Slide 8: Live Walkthrough (`analyzeScores`) -> O(N) Auxiliary Space
 * - Puzzle 1: Loop Allocation Illusion -> O(1)
 * - Puzzle 2: Invisible Call Stack     -> O(N)
 * - Puzzle 3 [BONUS BOSS LEVEL]: Halving Copy Trap (.slice) -> O(N)
 */

// Step 1A: In-Place Reversal -> O(1) Auxiliary Space
export function reverseInPlace(arr: number[]): number[] {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
    return arr;
}

// Step 1B: Copy Reversal -> O(N) Auxiliary Space
export function reverseCopy(arr: number[]): number[] {
    const result: number[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }
    return result;
}

// Step 3A: Linear Recursion -> O(N) Call Stack Space
export function factorial(n: number): number {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Step 3B: Halving Recursion (n / 2) -> O(log N) Call Stack Space
export function countHalves(n: number): number {
    if (n <= 1) return 1;
    return 1 + countHalves(Math.floor(n / 2));
}

// Step 4: Fibonacci Paradox -> O(2^N) Time, yet ONLY O(N) Space (Peak Stack Depth)
export function fibonacciWithDepth(n: number, depth = 1): { value: number; maxDepth: number } {
    if (n <= 1) return { value: n, maxDepth: depth };
    const left = fibonacciWithDepth(n - 1, depth + 1);
    const right = fibonacciWithDepth(n - 2, depth + 1);
    return {
        value: left.value + right.value,
        maxDepth: Math.max(left.maxDepth, right.maxDepth),
    };
}

// Slide 9 Live Walkthrough: analyzeScores -> O(N) Auxiliary Space
export function analyzeScores(scores: number[]): { uniqueCount: number; stackDepth: number } {
    const freq = new Array(26).fill(0); // O(1) fixed Heap
    const unique = new Set<number>();   // O(N) dynamic Heap

    for (let i = 0; i < scores.length; i++) {
        const normalized = scores[i] % 26; // O(1) reused slot
        freq[normalized]++;
        unique.add(scores[i]);
    }

    const stackDepth = countHalves(scores.length); // O(log N) Stack
    return { uniqueCount: unique.size, stackDepth };
}

// --- THE 3 LINKEDIN MEMORY PUZZLES (SLIDE 9) ---

// Puzzle 1: Loop Allocation Illusion -> O(1) Auxiliary Space
export function puzzle1SumPairs(n: number): number {
    let total = 0;
    for (let i = 0; i < n; i++) {
        const pairSum = i + (i + 1); // Reuses 1 slot every round -> O(1) Space
        total += pairSum;
    }
    return total;
}

// Puzzle 2: The Invisible Call Stack -> O(N) Auxiliary Space
export function puzzle2SumToN(n: number): number {
    if (n <= 0) return 0;
    return n + puzzle2SumToN(n - 1); // N + 1 active frames -> O(N) Space
}

// Puzzle 3 [BONUS BOSS LEVEL]: The Halving Copy Trap -> O(N) Auxiliary Space
export function puzzle3SplitAndCount(arr: number[]): { calls: number; totalSlicedElements: number } {
    if (arr.length <= 1) return { calls: 1, totalSlicedElements: 0 };
    const mid = Math.floor(arr.length / 2);
    const sliced = arr.slice(0, mid); // Allocates N/2, then N/4, N/8... simultaneously alive!
    const next = puzzle3SplitAndCount(sliced);
    return {
        calls: 1 + next.calls,
        totalSlicedElements: sliced.length + next.totalSlicedElements,
    };
}

// Demo Execution (Works on Node 22+ native TS, tsx, and ts-node)
const isDirectRun =
    (typeof require !== 'undefined' && require.main === module) ||
    (typeof process !== 'undefined' && process.argv[1]?.endsWith('space_complexity.ts'));

if (isDirectRun) {
    console.log("⚡ Day 3 TypeScript Demo (Space Complexity):");
    console.log("Step 1 In-Place Reverse:", reverseInPlace([1, 2, 3, 4]));
    console.log("Step 3 Factorial(5):", factorial(5), "(Peak Stack = 5 frames = O(N))");
    const fibRes = fibonacciWithDepth(10);
    console.log("Step 4 Fibonacci(10):", fibRes.value, "| Peak Stack Depth:", fibRes.maxDepth, "(O(N) Space despite O(2^N) Time!)");
    console.log("Slide 8 analyzeScores(16 items):", analyzeScores(Array.from({ length: 16 }, (_, i) => i)));
    console.log("Puzzle 1 sumPairs(10):", puzzle1SumPairs(10), "(Auxiliary Space = O(1))");
    console.log("Puzzle 2 sumToN(10):", puzzle2SumToN(10), "(Auxiliary Space = O(N) Stack)");
    const p3 = puzzle3SplitAndCount(Array(1000).fill(1));
    console.log("Puzzle 3 [BOSS] splitAndCount(N=1000):", p3, "(~995 sliced elements alive = O(N) Space!)");
}
