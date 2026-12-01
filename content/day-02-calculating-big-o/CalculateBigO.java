/**
 * Day 02: How to Calculate Time Complexity Line by Line (5-Step Decision Tree)
 * Language: Java (OpenJDK 23+)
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

import java.util.List;

public class CalculateBigO {

    // Step 3: Sequential Loops ADD -> O(A + B)
    public static <T, U> int step3Sequential(List<T> arrA, List<U> arrB) {
        int ops = 0;
        for (T ignored : arrA) { ops++; } // Runs A times
        for (U ignored : arrB) { ops++; } // Runs B times
        return ops; // Total = O(A + B)
    }

    // Step 4 (Case 2): Nested Loop with Inner Halving -> O(N log N)
    public static long step4HalvingNested(int n) {
        long ops = 0;
        for (int i = 0; i < n; i++) {
            int temp = n;
            while (temp > 1) {
                temp = temp / 2; // Cuts in half: log N
                ops++;
            }
        }
        return ops; // Outer (N) * Inner (log N) = O(N log N)
    }

    // Step 4 (Case 3): Full Nested Loops -> O(A * B)
    public static <T, U> long step4FullNested(List<T> arrA, List<U> arrB) {
        long ops = 0;
        for (int i = 0; i < arrA.size(); i++) {
            for (int j = 0; j < arrB.size(); j++) {
                ops++; // Runs A * B times
            }
        }
        return ops;
    }

    // Slide 8 Live Walkthrough: Multi-Part Function -> O(1 + N + N^2) = O(N^2)
    public static long processMetrics(int[] data) {
        int n = data.length;
        if (n == 0) return 0; // [Line A] O(1) guard check

        long ops = 1;
        for (int i = 0; i < n; i++) { // [Line B] Flat sequential loop (+N)
            ops++;
        }

        for (int i = 0; i < n; i++) {     // [Line C] Nested outer loop
            for (int j = 0; j < n; j++) { // [Line D] Nested inner child loop (+N^2)
                ops++;
            }
        }
        return ops; // 1 + N + N^2 -> O(N^2)
    }

    // --- THE 3 LINKEDIN INTERVIEW PUZZLES (SLIDE 9) ---

    // Puzzle 1: The Shrinking Triangle (Gauss Summation) -> O(N^2)
    public static long puzzle1ShrinkingTriangle(int n) {
        long count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i; j < n; j++) {
                count++; // N * (N + 1) / 2 = O(N^2)
            }
        }
        return count;
    }

    // Puzzle 2: While Loop Inside For Loop (Two Pointers) -> O(N) Amortized
    public static int puzzle2WhileInsideFor(int[] arr) {
        int count = 0;
        int j = 0; // Declared OUTSIDE and never resets!
        for (int i = 0; i < arr.length; i++) {
            while (j < arr.length && arr[j] - arr[i] <= 5) {
                j++; // Moves forward from 0 to N ONCE across entire run
                count++;
            }
        }
        return count; // Total pointer advances <= 2N -> O(N) Amortized
    }

    // Puzzle 3 [BONUS BOSS LEVEL]: The Shrinking Work Loop (Geometric Series) -> O(N)
    public static long puzzle3ShrinkingWorkLoop(int n) {
        long ops = 0;
        int current = n;
        while (current > 1) {
            for (int i = 0; i < current; i++) {
                ops++;
            }
            current = current / 2; // N + N/2 + N/4 + ... = 2N -> O(N)
        }
        return ops;
    }

    public static void main(String[] args) {
        System.out.println("⚡ Day 2 Java Demo (5-Step Decision Tree):");
        System.out.println("Step 4 Halving Nested (N=16): " + step4HalvingNested(16) + " ops (16 * 4 = 64 = O(N log N))");
        System.out.println("Live Walkthrough processMetrics (N=10): " + processMetrics(new int[10]) + " ops (1 + 10 + 100 = 111 = O(N^2))");
        System.out.println("Puzzle 1 Shrinking Triangle (N=10): " + puzzle1ShrinkingTriangle(10) + " ops (55 = O(N^2))");
        System.out.println("Puzzle 2 While Inside For ([1,2,4,7,10,15]): " + puzzle2WhileInsideFor(new int[]{1, 2, 4, 7, 10, 15}) + " j-increments (<= N = O(N))");
        System.out.println("Puzzle 3 [BOSS] Shrinking Work (N=1000): " + puzzle3ShrinkingWorkLoop(1000) + " ops (~2000 = O(N))");
    }
}
