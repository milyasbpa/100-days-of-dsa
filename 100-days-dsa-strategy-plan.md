# 100-Day DSA & LeetCode Master Strategy

A complete, battle-tested plan to master Data Structures & Algorithms, cover the entire `roadmap.sh` curriculum, practice hands-on LeetCode problems in JavaScript/TypeScript, and build an inbound recruiter magnet on LinkedIn using AI-generated visual carousels.

---

## 1. Executive Summary & Core Decisions

| Dimension | Decision | Rationale |
| :--- | :--- | :--- |
| **Pacing & Branding** | **100-Day Journey (`#100DaysOfDSA`)** | Highly recognized challenge format on LinkedIn; provides ample runway to cover the full `roadmap.sh` without rushing. |
| **Language** | **JavaScript / TypeScript** | Direct alignment with Junior/Mid Full-Stack & Frontend engineering roles. |
| **Curriculum Model** | **Hybrid: Theory -> LeetCode Pattern** | Bridges academic concepts (from `roadmap.sh`) with practical interview pattern recognition. |
| **Scope** | **Full Roadmap.sh Coverage** | Covers all standard linear, non-linear, and advanced academic data structures (AVL, B-Trees, Segment Trees) to project deep CS competence. |
| **Daily Routine** | **Attempt First (25m) -> AI Visualizes (5m) -> Review & Post (5m)** | Builds real whiteboard/coding chops while offloading 100% of the copywriting and graphic design friction. |
| **Visual Asset** | **Multi-Page PDF Carousels (4–5 slides)** | Generates maximum dwell time and engagement in the LinkedIn algorithm. |
| **Soft-Selling Goal** | **Inbound Job Interviews + Starred GitHub Hub** | Generates job inquiries from recruiters and engineering managers, backed by an open-source portfolio repository. |

---

## 2. The 100-Day Curriculum Blueprint

This roadmap maps every single node from your uploaded `roadmap.sh` image directly to daily study topics and paired LeetCode / hands-on exercises in TypeScript/JavaScript.

```mermaid
flowchart TD
    P1["Phase 1: Fundamentals & Basic DS\n(Days 1–15)"] --> P2["Phase 2: Sorting, Searching & Linear Patterns\n(Days 16–32)"]
    P2 --> P3["Phase 3: Trees, BST & Hierarchical DS\n(Days 33–52)"]
    P3 --> P4["Phase 4: Graphs & Network Algorithms\n(Days 53–70)"]
    P4 --> P5["Phase 5: Advanced & Complex Data Structures\n(Days 71–85)"]
    P5 --> P6["Phase 6: Problem-Solving Techniques & DP\n(Days 86–100)"]
```

---

### Phase 1: Complexity & Linear Fundamentals (Days 1–15)
*Goal: Solidify asymptotic analysis and basic memory layouts.*

* **Day 1:** Big-O, Big-$\Theta$, Big-$\Omega$ Notation & Why Constants are Dropped.
* **Day 2:** Common Runtimes Visualized ($O(1) \to O(\log N) \to O(N) \to O(N^2) \to O(2^N)$).
* **Day 3:** Space vs. Time Complexity: Call stack memory vs. Auxiliary memory.
* **Day 4:** Static Arrays vs. Dynamic Arrays (Memory contiguous layout & JS Array resizing).
* **Day 5:** Arrays in Practice — **LeetCode 217:** *Contains Duplicate* (Hash Set vs. Array).
* **Day 6:** Singly Linked List: Node structure, pointer manipulation in TS.
* **Day 7:** Doubly Linked List & Sentinel (Dummy) Head technique.
* **Day 8:** Linked List in Practice — **LeetCode 206:** *Reverse Linked List*.
* **Day 9:** Linked List Cycle Detection — **LeetCode 141:** *Linked List Cycle* (Floyd's Tortoise & Hare).
* **Day 10:** Stacks: LIFO principle & Call Stack memory layout.
* **Day 11:** Stack in Practice — **LeetCode 20:** *Valid Parentheses*.
* **Day 12:** Queues: FIFO principle & Implementing a Queue using JS Arrays vs. Pointers.
* **Day 13:** Queue in Practice — **LeetCode 232:** *Implement Queue using Stacks*.
* **Day 14:** Hash Tables: Hash functions, collisions, Chaining vs. Open Addressing.
* **Day 15:** Hash Tables in Practice — **LeetCode 1:** *Two Sum* & **LeetCode 49:** *Group Anagrams*.

---

### Phase 2: Sorting, Searching & Core Linear Patterns (Days 16–32)
*Goal: Master standard comparisons and classic interview two-pointer/window patterns.*

* **Day 16:** Linear Search vs. Binary Search: The power of logarithmic reduction.
* **Day 17:** Binary Search Template — **LeetCode 704:** *Binary Search* (`left <= right` boundary rules).
* **Day 18:** Binary Search in Rotated Array — **LeetCode 33:** *Search in Rotated Sorted Array*.
* **Day 19:** Bubble Sort & Selection Sort: Understanding quadratic comparison.
* **Day 20:** Insertion Sort: Why it excels for nearly-sorted data.
* **Day 21:** Merge Sort: Divide-and-Conquer visual recursion and $O(N \log N)$ guarantee.
* **Day 22:** Quick Sort: Partitioning logic, Pivot selection & Average vs. Worst case.
* **Day 23:** Two Pointers (Opposite Direction) — **LeetCode 167:** *Two Sum II (Sorted Array)*.
* **Day 24:** Two Pointers — **LeetCode 15:** *3Sum* (Sorting + Two Pointers).
* **Day 25:** Two Pointers (Greedy Convergence) — **LeetCode 11:** *Container With Most Water*.
* **Day 26:** Sliding Window (Fixed Size) — Max sum subarray of size $K$.
* **Day 27:** Sliding Window (Dynamic Size) — **LeetCode 3:** *Longest Substring Without Repeating Characters*.
* **Day 28:** Sliding Window (Harder Constraint) — **LeetCode 424:** *Longest Repeating Character Replacement*.
* **Day 29:** Prefix Sum Technique: Answering range sum queries in $O(1)$ time.
* **Day 30:** Prefix Sum in Practice — **LeetCode 560:** *Subarray Sum Equals K*.
* **Day 31:** Monotonic Stack: The $O(N)$ trick for Next Greater Element.
* **Day 32:** Monotonic Stack in Practice — **LeetCode 739:** *Daily Temperatures*.

---

### Phase 3: Trees, BST & Hierarchical Structures (Days 33–52)
*Goal: Master recursive traversals and binary search properties.*

* **Day 33:** Tree Terminology: Root, Edge, Leaf, Depth, Height, Balanced Trees.
* **Day 34:** Binary Tree Representation in TypeScript (`class TreeNode`).
* **Day 35:** Depth-First Search (DFS): Pre-order, In-order, and Post-order visually compared.
* **Day 36:** DFS in Practice — **LeetCode 104:** *Maximum Depth of Binary Tree*.
* **Day 37:** DFS Tree Inversion — **LeetCode 226:** *Invert Binary Tree*.
* **Day 38:** Breadth-First Search (BFS): Level-Order traversal using a Queue.
* **Day 39:** BFS in Practice — **LeetCode 102:** *Binary Tree Level Order Traversal*.
* **Day 40:** Binary Search Tree (BST): The invariant ($Left < Root < Right$).
* **Day 41:** BST Validation — **LeetCode 98:** *Validate Binary Search Tree*.
* **Day 42:** Lowest Common Ancestor — **LeetCode 235:** *LCA of a BST*.
* **Day 43:** Balanced Trees: The problem of skewed degenerate BSTs ($O(N)$ degradation).
* **Day 44:** AVL Trees (Roadmap.sh topic): Balance Factor and Single Rotations (Left, Right).
* **Day 45:** AVL Trees: Double Rotations (Left-Right, Right-Left) visualized.
* **Day 46:** B-Trees & B+ Trees (Roadmap.sh topic): Why databases use multi-way search trees.
* **Day 47:** Heaps / Priority Queues: Complete binary tree represented as a flat array.
* **Day 48:** Heap Operations: Percolate Up (Insert) & Percolate Down (Extract Min/Max).
* **Day 49:** Top-K Pattern — **LeetCode 215:** *Kth Largest Element in an Array*.
* **Day 50:** Two Heaps Pattern — **LeetCode 295:** *Find Median from Data Stream*.
* **Day 51:** Heap in Practice — **LeetCode 347:** *Top K Frequent Elements*.
* **Day 52:** Tree Phase Milestone: Recap & Pattern Cheat Sheet.

---

### Phase 4: Graphs & Network Algorithms (Days 53–70)
*Goal: Understand relational structures and pathfinding algorithms.*

* **Day 53:** Graph Fundamentals: Directed vs. Undirected, Weighted vs. Unweighted, Cycles.
* **Day 54:** Graph Representations: Adjacency Matrix vs. Adjacency List in JS/TS.
* **Day 55:** Graph DFS: Recursive traversal and visited tracking.
* **Day 56:** Graph BFS: Finding the unweighted shortest path.
* **Day 57:** Island Traversal (Matrix as Graph) — **LeetCode 200:** *Number of Islands*.
* **Day 58:** Matrix BFS — **LeetCode 994:** *Rotting Oranges* (Multi-source BFS).
* **Day 59:** Topological Sort: Dependency resolution using Kahn's Algorithm (in-degrees).
* **Day 60:** Topological Sort in Practice — **LeetCode 207:** *Course Schedule*.
* **Day 61:** Shortest Path: Dijkstra’s Algorithm visualized with a Priority Queue.
* **Day 62:** Shortest Path: Bellman-Ford Algorithm (handling negative edge weights).
* **Day 63:** Pathfinding: A* Search Algorithm (Heuristics & Manhattan Distance).
* **Day 64:** Minimum Spanning Tree (MST): Cut Property and Spanning Tree definition.
* **Day 65:** Prim’s Algorithm for MST (Greedy edge expansion).
* **Day 66:** Kruskal’s Algorithm for MST (Sorting edges + Disjoint Set).
* **Day 67:** Clone Graph — **LeetCode 133:** *Clone Graph* (Graph Hash Map mapping).
* **Day 68:** Word Ladder — **LeetCode 127:** *Word Ladder* (Shortest transformation sequence).
* **Day 69:** Graph Cycle Detection in Directed Graphs (3-color state / DFS backtracking).
* **Day 70:** Graph Phase Milestone: The Ultimate Graph Decision Flowchart.

---

### Phase 5: Advanced & Complex Data Structures (Days 71–85)
*Goal: Cover the full academic roadmap.sh advanced structures.*

* **Day 71:** Trie (Prefix Tree): Node structure and child maps in TypeScript.
* **Day 72:** Trie in Practice — **LeetCode 208:** *Implement Trie (Prefix Tree)*.
* **Day 73:** Word Search with Trie — **LeetCode 212:** *Word Search II* (Backtracking + Trie).
* **Day 74:** Disjoint Set Union (Union-Find): `find()` with Path Compression.
* **Day 75:** Disjoint Set Union: `union()` by Rank/Size.
* **Day 76:** Union-Find in Practice — **LeetCode 684:** *Redundant Connection*.
* **Day 77:** Segment Trees (Roadmap.sh topic): Range sum and range minimum query trees.
* **Day 78:** Segment Trees: Point update & range query in $O(\log N)$.
* **Day 79:** Fenwick Tree (Binary Indexed Tree): Efficient prefix sums and lowest set bit operations (`x & (-x)`).
* **Day 80:** Suffix Trees & Suffix Arrays: The intuition behind full-text search.
* **Day 81:** 2-3 Trees & 2-3-4 Trees: Self-balancing multiway search structures.
* **Day 82:** Skip Lists: Probabilistic alternative to balanced search trees.
* **Day 83:** Database Indexing Fundamentals: Linear Indexing vs. Tree-Based (B+ Tree) Indexing.
* **Day 84:** Inverted Index: How search engines index text (full-stack application).
* **Day 85:** Advanced Structures Milestone: When to use which complex structure.

---

### Phase 6: Problem-Solving Techniques, DP & Capstone (Days 86–100)
*Goal: Master dynamic programming and package your portfolio for recruiter conversion.*

* **Day 86:** Recursion Fundamentals: Base cases, recurrence relations, and Call Stack visualization.
* **Day 87:** Backtracking Template: Choose $\to$ Explore $\to$ Unchoose.
* **Day 88:** Backtracking in Practice — **LeetCode 78:** *Subsets* & **LeetCode 46:** *Permutations*.
* **Day 89:** Greedy Algorithms: The Greedy Choice Property vs. Dynamic Programming.
* **Day 90:** Interval Scheduling — **LeetCode 56:** *Merge Intervals*.
* **Day 91:** Interval Insertion — **LeetCode 57:** *Insert Interval*.
* **Day 92:** Dynamic Programming (DP) Intuition: Overlapping subproblems & Optimal substructure.
* **Day 93:** DP: Memoization (Top-Down) vs. Tabulation (Bottom-Up) visual breakdown.
* **Day 94:** 1D DP — **LeetCode 70:** *Climbing Stairs* & **LeetCode 198:** *House Robber*.
* **Day 95:** 1D DP — **LeetCode 322:** *Coin Change* (Unbounded knapsack style).
* **Day 96:** 2D DP — **LeetCode 62:** *Unique Paths* (Grid traversal tabulation).
* **Day 97:** Longest Common Subsequence (LCS) intuition and 2D matrix traversal.
* **Day 98:** Cyclic Sort Pattern: In-place array sorting in $O(N)$ time.
* **Day 99:** The 14 Essential LeetCode Patterns: The Master Cheat Sheet Carousel.
* **Day 100 (Grand Finale):** Capstone Post — *"100 Days of Algorithms: What I Learned After Solving 150+ Problems & Diagramming Every Single Concept."* + Open-Source Repo launch.

---

## 3. The Daily 45-Minute Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Dev as You
    participant LC as LeetCode / IDE
    participant AI as Antigravity / AI
    participant Hub as GitHub Repo
    participant LI as LinkedIn

    Dev->>LC: Attempt problem hands-on (25 mins)
    Note over Dev,LC: Build genuine muscle memory!
    Dev->>AI: "Generate Day X: [Topic]" (1 min)
    AI-->>Dev: Multi-page PDF Carousel + Post Caption (2 mins)
    Dev->>AI: Review slides & solidfy mental model (5 mins)
    Dev->>Hub: Commit clean TS code + summary (2 mins)
    Dev->>LI: Upload PDF carousel + Paste caption (2 mins)
    LI-->>Dev: DMs, Profile Visits, Recruiter Leads
```

---

## 4. The LinkedIn Soft-Selling Playbook

### 1. The Caption Formula (High-Hook & Recruiter Magnet)
```text
[LINE 1 - The Hook]: Most candidates get stuck on [TOPIC] because they try to [COMMON MISTAKE].
[LINE 2]: Here is the visual mental model to solve it in linear O(N) time:

[BODY - 60-Second Explanation]:
• 2-3 concise bullet points explaining the core intuition.
• Why the brute force approach fails.
• The "Aha!" moment that unlocked it for you.

[CAROUSEL PROMPT]:
Swipe through the carousel below for:
- 📌 Step-by-step visual pointer / state walkthrough
- 💻 Universal TypeScript boilerplate template
- 📊 Big-O space and time complexity trade-offs
- 🎯 Curated LeetCode practice problems

---
💡 Day [X] of #100DaysOfDSA — documenting computer science & algorithm patterns in public.
⭐ Full open-source notes & TypeScript templates on my GitHub (link in first comment).
🚀 Actively interviewing for Full-Stack / Frontend roles — feel free to connect!

#SoftwareEngineering #TypeScript #DataStructures #Algorithms #LeetCode #CodingInterview #TechInterviews #100DaysOfCode
```

### 2. Handling Inbound Recruiter & Lead DMs
When recruiters or engineering managers message you:
* **The Response Template:**
  > *"Hi [Name], thanks for reaching out! Yes, I’m actively preparing for Full-Stack / Frontend roles focused on modern TypeScript/React/Node ecosystems. You can check my open-source algorithm notes and project portfolio here: [GitHub link]. I’d love to learn more about the role your team is looking to fill."*

---

## 5. Next Steps

Whenever you are ready to begin **Day 1 (Big-O & Algorithmic Complexity)**, let me know and we will kick off the journey!
