/**
 * Day 01: Algorithmic Complexity & Big-O Notation
 * Language: Java (OpenJDK 23+)
 * 
 * Demonstrating the primary Big-O time complexity classes:
 * 1. O(1)      - Constant Time
 * 2. O(N)      - Linear Time
 * 3. O(N + M)  - Multiple Inputs (Sequential)
 * 4. O(N^2)    - Quadratic Time (Nested)
 * 5. O(log N)  - Logarithmic Time (Halving)
 */

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ComplexityExamples {

    // 1. O(1) - Constant Time: Direct array access
    public static <T> T constantLookup(List<T> items) {
        if (items.isEmpty()) return null;
        return items.get(0); // Exactly 1 operation regardless of list size
    }

    // 2. O(N) - Linear Time: Single traversal
    public static void linearScan(int[] items) {
        for (int i = 0; i < items.length; i++) {
            // Runs N times as N scales to infinity
        }
    }

    // 3. O(N + M) - Sequential Loops with different inputs
    public static void sequentialScan(int[] arrA, int[] arrB) {
        for (int item : arrA) { /* O(N) */ }
        for (int item : arrB) { /* O(M) */ }
    }

    // 4. O(N^2) - Quadratic Time: Nested loops (all pairs comparison)
    public static List<int[]> quadraticAllPairs(int[] items) {
        List<int[]> pairs = new ArrayList<>();
        for (int i = 0; i < items.length; i++) {
            for (int j = 0; j < items.length; j++) {
                pairs.add(new int[]{items[i], items[j]}); // Runs N * N times
            }
        }
        return pairs;
    }

    // 5. O(log N) - Logarithmic Time: Halving problem space each iteration
    public static int countHalves(long n) {
        int steps = 0;
        long current = n;
        while (current > 1) {
            current = current / 2; // Drops half remaining numbers
            steps++;
        }
        return steps;
    }

    public static void main(String[] args) {
        System.out.println("⚡ Day 1 Java Demo:");
        List<String> sampleList = Arrays.asList("Apple", "Banana", "Cherry");
        System.out.println("O(1) First Item: " + constantLookup(sampleList));
        System.out.println("O(log N) Steps for N=1,000,000: " + countHalves(1_000_000) + " steps");
    }
}
