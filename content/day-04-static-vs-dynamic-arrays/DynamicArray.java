/**
 * Day 04: Static Arrays vs. Dynamic Arrays (Contiguous RAM & Resizing Physics)
 * Language: Java (OpenJDK 23+)
 *
 * Demonstrates:
 * 1. Custom `DynamicArray` built from scratch wrapping a fixed `int[]` (2x doubling)
 * 2. Tracking exact copy count: 2x Doubling (Amortized O(1)) vs. +10 Additive Resize (O(N^2)!)
 * 3. The 3 LinkedIn Array Interview Puzzles from Slide 10
 */

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class DynamicArray {
    private int[] data;
    private int length = 0;
    private int capacity;
    public int totalCopies = 0;
    public int resizeCount = 0;

    public DynamicArray(int initialCapacity) {
        this.capacity = Math.max(1, initialCapacity);
        this.data = new int[this.capacity];
    }

    public int size() { return length; }
    public int cap() { return capacity; }

    // O(1) Direct index jump
    public int get(int index) {
        if (index < 0 || index >= length) throw new IndexOutOfBoundsException();
        return data[index];
    }

    // O(1) Amortized append (rare O(N) spike on resize)
    public void push(int val) {
        if (length == capacity) {
            resize(capacity * 2);
        }
        data[length++] = val;
    }

    // O(1) Remove from end (no shifting needed)
    public int pop() {
        if (length == 0) throw new IllegalStateException("Array is empty");
        return data[--length];
    }

    // O(N) Insert at arbitrary index (must shift elements right!)
    public void insertAt(int index, int val) {
        if (index < 0 || index > length) throw new IndexOutOfBoundsException();
        if (length == capacity) {
            resize(capacity * 2);
        }
        for (int i = length; i > index; i--) {
            data[i] = data[i - 1]; // Shifting right!
        }
        data[index] = val;
        length++;
    }

    private void resize(int newCapacity) {
        int[] next = new int[newCapacity];
        for (int i = 0; i < length; i++) {
            next[i] = data[i];
            totalCopies++;
        }
        data = next;
        capacity = newCapacity;
        resizeCount++;
    }

    public int[] toArray() {
        return Arrays.copyOf(data, length);
    }

    // Puzzle 3 Demo: Bad Additive (+10) Resize Strategy -> O(N^2) Total Copies!
    public static int[] simulateAdditiveResize(int n, int step) {
        int capacity = step;
        int length = 0;
        int resizes = 0;
        int totalCopies = 0;

        for (int i = 0; i < n; i++) {
            if (length == capacity) {
                totalCopies += length;
                capacity += step;
                resizes++;
            }
            length++;
        }
        return new int[]{resizes, totalCopies};
    }

    // Puzzle 1: O(1) index jumps + O(N) linear search -> O(N)
    public static boolean puzzle1Check(int[] arr, int target) {
        int first = arr[0];
        int last = arr[arr.length - 1];
        boolean found = false;
        for (int num : arr) {
            if (num == target) { found = true; break; }
        }
        return found && first != last;
    }

    // Optimal O(N) version of Puzzle 2 (pushing backwards instead of list.add(0, val))
    public static List<Integer> puzzle2ReverseBuildFast(int[] nums) {
        List<Integer> out = new ArrayList<>(nums.length); // Pre-sized!
        for (int i = nums.length - 1; i >= 0; i--) {
            out.add(nums[i]);
        }
        return out;
    }

    public static void main(String[] args) {
        System.out.println("⚡ Day 4 Java Demo (Static vs. Dynamic Arrays):");

        DynamicArray da = new DynamicArray(2);
        da.push(10);
        da.push(20);
        da.push(30); // Triggers resize 2 -> 4
        da.insertAt(0, 5); // Shifts [10, 20, 30] right!
        System.out.println("Custom DynamicArray after push(10,20,30) + insertAt(0,5): " + Arrays.toString(da.toArray()) + " | cap: " + da.cap());

        // Benchmark N = 1,000 pushes: 2x Doubling vs. +10 Additive Resize (Puzzle 3!)
        DynamicArray doubling = new DynamicArray(10);
        for (int i = 0; i < 1000; i++) doubling.push(i);
        int[] additive = simulateAdditiveResize(1000, 10);

        System.out.println("N=1,000 pushes [2x Doubling]:   resizes = " + doubling.resizeCount + " | totalCopies = " + doubling.totalCopies + " (< 2N -> O(1) Amortized!)");
        System.out.println("N=1,000 pushes [+10 Additive]:  resizes = " + additive[0] + " | totalCopies = " + additive[1] + " (~N^2/20 -> O(N^2) Total!)");
        System.out.println("Puzzle 1 check([1,2,3,4], 3): " + puzzle1Check(new int[]{1, 2, 3, 4}, 3));
        System.out.println("Puzzle 2 reverseBuild([1,2,3,4]): " + puzzle2ReverseBuildFast(new int[]{1, 2, 3, 4}));
    }
}
