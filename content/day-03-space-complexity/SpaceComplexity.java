/**
 * Day 03: Space Complexity Demystified (Auxiliary Memory & Call Stack)
 * Language: Java (OpenJDK 23+)
 *
 * Demonstrating all 5 Steps + Live Walkthrough + The 3 Memory Puzzles (Slide 9):
 * - Step 1: In-Place O(1) vs. Copy O(N) Auxiliary Space
 * - Step 2: Fixed Array O(1) vs. 1D Set O(N) vs. 2D Grid O(N^2)
 * - Step 3: Call Stack Depth — Linear O(N) vs. Halving O(log N)
 * - Step 4: Memory Reuse & The Fibonacci Paradox (O(2^N) Time, O(N) Space)
 * - Slide 8: Live Walkthrough (`analyzeScores`) -> O(N) Auxiliary Space
 * - Puzzle 1: Loop Allocation Illusion -> O(1)
 * - Puzzle 2: Invisible Call Stack     -> O(N)
 * - Puzzle 3 [BONUS BOSS LEVEL]: Halving Copy Trap (Arrays.copyOfRange) -> O(N)
 */

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class SpaceComplexity {

    // Step 1A: In-Place Reversal -> O(1) Auxiliary Space
    public static int[] reverseInPlace(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        return arr;
    }

    // Step 1B: Copy Reversal -> O(N) Auxiliary Space
    public static int[] reverseCopy(int[] arr) {
        int[] result = new int[arr.length];
        for (int i = 0; i < arr.length; i++) {
            result[i] = arr[arr.length - 1 - i];
        }
        return result;
    }

    // Step 3A: Linear Recursion -> O(N) Call Stack Space
    public static long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    // Step 3B: Halving Recursion (n / 2) -> O(log N) Call Stack Space
    public static int countHalves(int n) {
        if (n <= 1) return 1;
        return 1 + countHalves(n / 2);
    }

    // Step 4: Fibonacci Paradox -> O(2^N) Time, yet ONLY O(N) Space
    public static int[] fibonacciWithDepth(int n, int depth) {
        if (n <= 1) return new int[]{n, depth};
        int[] left = fibonacciWithDepth(n - 1, depth + 1);
        int[] right = fibonacciWithDepth(n - 2, depth + 1);
        return new int[]{left[0] + right[0], Math.max(left[1], right[1])};
    }

    // Slide 9 Live Walkthrough: analyzeScores -> O(N) Auxiliary Space
    public static int[] analyzeScores(int[] scores) {
        int[] freq = new int[26];               // O(1) fixed Heap
        Set<Integer> unique = new HashSet<>();  // O(N) dynamic Heap

        for (int score : scores) {
            int normalized = score % 26;        // O(1) reused slot
            freq[normalized]++;
            unique.add(score);
        }

        int stackDepth = countHalves(scores.length); // O(log N) Stack
        return new int[]{unique.size(), stackDepth};
    }

    // --- THE 3 LINKEDIN MEMORY PUZZLES (SLIDE 9) ---

    // Puzzle 1: Loop Allocation Illusion -> O(1) Auxiliary Space
    public static long puzzle1SumPairs(int n) {
        long total = 0;
        for (int i = 0; i < n; i++) {
            long pairSum = i + (i + 1L); // Reuses 1 slot every round -> O(1) Space
            total += pairSum;
        }
        return total;
    }

    // Puzzle 2: The Invisible Call Stack -> O(N) Auxiliary Space
    public static long puzzle2SumToN(int n) {
        if (n <= 0) return 0;
        return n + puzzle2SumToN(n - 1); // N + 1 active frames -> O(N) Space
    }

    // Puzzle 3 [BONUS BOSS LEVEL]: The Halving Copy Trap -> O(N) Auxiliary Space
    public static int[] puzzle3SplitAndCount(int[] arr) {
        if (arr.length <= 1) return new int[]{1, 0};
        int mid = arr.length / 2;
        int[] sliced = Arrays.copyOfRange(arr, 0, mid); // Allocates N/2, N/4, N/8... simultaneously alive!
        int[] next = puzzle3SplitAndCount(sliced);
        return new int[]{1 + next[0], sliced.length + next[1]};
    }

    public static void main(String[] args) {
        System.out.println("⚡ Day 3 Java Demo (Space Complexity):");
        System.out.println("Step 1 In-Place Reverse: " + Arrays.toString(reverseInPlace(new int[]{1, 2, 3, 4})));
        System.out.println("Step 3 Factorial(5): " + factorial(5) + " (Peak Stack = 5 frames = O(N))");
        int[] fibRes = fibonacciWithDepth(10, 1);
        System.out.println("Step 4 Fibonacci(10): " + fibRes[0] + " | Peak Stack Depth: " + fibRes[1] + " (O(N) Space despite O(2^N) Time!)");
        int[] scores = new int[16];
        for (int i = 0; i < 16; i++) scores[i] = i;
        int[] analysis = analyzeScores(scores);
        System.out.println("Slide 8 analyzeScores(16 items): uniqueCount=" + analysis[0] + ", stackDepth=" + analysis[1]);
        System.out.println("Puzzle 1 sumPairs(10): " + puzzle1SumPairs(10) + " (Auxiliary Space = O(1))");
        System.out.println("Puzzle 2 sumToN(10): " + puzzle2SumToN(10) + " (Auxiliary Space = O(N) Stack)");
        int[] p3 = puzzle3SplitAndCount(new int[1000]);
        System.out.println("Puzzle 3 [BOSS] splitAndCount(N=1000): calls=" + p3[0] + ", totalSlicedElements=" + p3[1] + " (~995 alive = O(N) Space!)");
    }
}
