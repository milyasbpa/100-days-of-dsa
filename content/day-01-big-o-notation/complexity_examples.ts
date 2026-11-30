/**
 * Day 01: Algorithmic Complexity & Big-O Notation
 * Language: TypeScript
 * 
 * Demonstrating the primary Big-O time complexity classes:
 * 1. O(1)      - Constant Time
 * 2. O(N)      - Linear Time
 * 3. O(N + M)  - Multiple Inputs (Sequential)
 * 4. O(N^2)    - Quadratic Time (Nested)
 * 5. O(log N)  - Logarithmic Time (Halving)
 */

// 1. O(1) - Constant Time: Direct array index lookup
export function constantLookup<T>(items: T[]): T | undefined {
    return items[0]; // Exactly 1 operation regardless of array size
}

// 2. O(N) - Linear Time: Single traversal over N elements
export function linearScan<T>(items: T[]): void {
    for (let i = 0; i < items.length; i++) {
        // Runs N times as N scales to infinity
    }
}

// 3. O(N + M) - Sequential Loops with different inputs
export function sequentialScan<A, B>(arrA: A[], arrB: B[]): void {
    // Total cost = N operations + M operations = O(N + M)
    for (const item of arrA) { /* O(N) */ }
    for (const item of arrB) { /* O(M) */ }
}

// 4. O(N^2) - Quadratic Time: Nested loops (all pairs comparison)
export function quadraticAllPairs(items: number[]): number[][] {
    const pairs: number[][] = [];
    for (let i = 0; i < items.length; i++) {
        for (let j = 0; j < items.length; j++) {
            pairs.push([items[i], items[j]]); // Runs N * N times
        }
    }
    return pairs;
}

// 5. O(log N) - Logarithmic Time: Halving problem space each iteration
export function countHalves(n: number): number {
    let steps = 0;
    let current = n;
    while (current > 1) {
        current = Math.floor(current / 2); // Drops half remaining numbers
        steps++;
    }
    return steps;
}

// Test / Demo run
if (typeof require !== 'undefined' && require.main === module) {
    console.log("⚡ Day 1 TypeScript Demo:");
    console.log("O(1) first item:", constantLookup([10, 20, 30]));
    console.log("O(log N) steps for N=1,000,000:", countHalves(1_000_000), "steps");
}
