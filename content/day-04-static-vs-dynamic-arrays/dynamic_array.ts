/**
 * Day 04: Static Arrays vs. Dynamic Arrays (Contiguous RAM & Resizing Physics)
 * Language: TypeScript
 *
 * Demonstrates:
 * 1. Custom `DynamicArray` built from scratch wrapping a fixed `Int32Array` (2x doubling)
 * 2. Tracking exact copy count: 2x Doubling (Amortized O(1)) vs. +10 Additive Resize (O(N^2)!)
 * 3. The 3 LinkedIn Array Interview Puzzles from Slide 10
 */

export class DynamicArray {
    private data: Int32Array;
    private length = 0;
    private capacity: number;
    public totalCopies = 0;
    public resizeCount = 0;

    constructor(initialCapacity = 2) {
        this.capacity = Math.max(1, initialCapacity);
        this.data = new Int32Array(this.capacity);
    }

    get size(): number {
        return this.length;
    }

    get cap(): number {
        return this.capacity;
    }

    // O(1) Direct index jump
    get(index: number): number {
        if (index < 0 || index >= this.length) throw new RangeError("Index out of bounds");
        return this.data[index];
    }

    // O(1) Amortized append (rare O(N) spike on resize)
    push(val: number): void {
        if (this.length === this.capacity) {
            this.resize(this.capacity * 2);
        }
        this.data[this.length++] = val;
    }

    // O(1) Remove from end (no shifting needed)
    pop(): number {
        if (this.length === 0) throw new RangeError("Array is empty");
        return this.data[--this.length];
    }

    // O(N) Insert at arbitrary index (must shift elements right!)
    insertAt(index: number, val: number): void {
        if (index < 0 || index > this.length) throw new RangeError("Index out of bounds");
        if (this.length === this.capacity) {
            this.resize(this.capacity * 2);
        }
        for (let i = this.length; i > index; i--) {
            this.data[i] = this.data[i - 1]; // Shifting right!
        }
        this.data[index] = val;
        this.length++;
    }

    private resize(newCapacity: number): void {
        const next = new Int32Array(newCapacity);
        for (let i = 0; i < this.length; i++) {
            next[i] = this.data[i];
            this.totalCopies++;
        }
        this.data = next;
        this.capacity = newCapacity;
        this.resizeCount++;
    }

    toArray(): number[] {
        return Array.from(this.data.slice(0, this.length));
    }
}

// Puzzle 3 Demo: Bad Additive (+10) Resize Strategy -> O(N^2) Total Copies!
export function simulateAdditiveResize(n: number, step = 10): { resizes: number; totalCopies: number } {
    let capacity = step;
    let length = 0;
    let resizes = 0;
    let totalCopies = 0;

    for (let i = 0; i < n; i++) {
        if (length === capacity) {
            totalCopies += length; // Must copy ALL existing elements
            capacity += step;      // Additive growth (+10)
            resizes++;
        }
        length++;
    }
    return { resizes, totalCopies };
}

// --- THE 3 LINKEDIN ARRAY PUZZLES (SLIDE 10) ---

// Puzzle 1: O(1) index jumps + O(N) hidden scan -> O(N)
export function puzzle1Check(arr: number[], target: number): boolean {
    const first = arr[0];
    const last = arr[arr.length - 1];
    return arr.includes(target) && first !== last;
}

// Puzzle 2: .unshift() inside a loop -> O(N^2) due to shifting every round!
export function puzzle2ReverseBuildSlow(nums: number[]): number[] {
    const out: number[] = [];
    for (let i = 0; i < nums.length; i++) {
        out.unshift(nums[i]);
    }
    return out;
}

// Optimal O(N) fix for Puzzle 2: push to end O(1) iterating backwards!
export function puzzle2ReverseBuildFast(nums: number[]): number[] {
    const out: number[] = [];
    for (let i = nums.length - 1; i >= 0; i--) {
        out.push(nums[i]);
    }
    return out;
}

// Demo Execution (Works on Node 22+ native TS, tsx, and ts-node)
const isDirectRun =
    (typeof require !== 'undefined' && require.main === module) ||
    (typeof process !== 'undefined' && process.argv[1]?.endsWith('dynamic_array.ts'));

if (isDirectRun) {
    console.log("⚡ Day 4 TypeScript Demo (Static vs. Dynamic Arrays):");

    const da = new DynamicArray(2);
    da.push(10);
    da.push(20);
    da.push(30); // Triggers resize 2 -> 4
    da.insertAt(0, 5); // Shifts [10, 20, 30] right!
    console.log("Custom DynamicArray after push(10,20,30) + insertAt(0,5):", da.toArray(), "| cap:", da.cap);

    // Benchmark N = 1,000 pushes: 2x Doubling vs. +10 Additive Resize (Puzzle 3!)
    const doubling = new DynamicArray(10);
    for (let i = 0; i < 1000; i++) doubling.push(i);
    const additive = simulateAdditiveResize(1000, 10);

    console.log("N=1,000 pushes [2x Doubling]:   resizes =", doubling.resizeCount, "| totalCopies =", doubling.totalCopies, "(< 2N -> O(1) Amortized!)");
    console.log("N=1,000 pushes [+10 Additive]:  resizes =", additive.resizes, "| totalCopies =", additive.totalCopies, "(~N^2/20 -> O(N^2) Total!)");
    console.log("Puzzle 1 check([1,2,3,4], 3):", puzzle1Check([1, 2, 3, 4], 3));
    console.log("Puzzle 2 reverseBuild([1,2,3,4]):", puzzle2ReverseBuildFast([1, 2, 3, 4]));
}
