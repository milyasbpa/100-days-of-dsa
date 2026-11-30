/**
 * Day 01: Algorithmic Complexity & Big-O Notation
 * Language: TypeScript
 * 
 * Demonstrating the 4 primary Big-O time complexity classes from Slide 4:
 * 1. O(1)      - Constant Time (Instant lookup)
 * 2. O(N)      - Linear Time (Single pass loop)
 * 3. O(N^2)    - Quadratic Time (Nested loops)
 * 4. O(log N)  - Logarithmic Time (Halving input)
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

// 3. O(N^2) - Quadratic Time: Nested loops (all pairs comparison)
export function quadraticAllPairs(items: number[]): number[][] {
    const pairs: number[][] = [];
    for (let i = 0; i < items.length; i++) {
        for (let j = 0; j < items.length; j++) {
            pairs.push([items[i], items[j]]); // Runs N * N times
        }
    }
    return pairs;
}

// 4. O(log N) - Logarithmic Time: Halving problem space each iteration
export function countHalves(n: number): number {
    let steps = 0;
    let current = n;
    while (current > 1) {
        current = Math.floor(current / 2); // Drops half of the remaining numbers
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
