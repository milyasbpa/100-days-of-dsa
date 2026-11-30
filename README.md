# 🚀 100 Days of DSA (Data Structures & Algorithms)

> Documenting Data Structures, Algorithms, and Technical Interview patterns from first principles.  
> Every day features visual carousels, theoretical breakdowns, and dual implementations in **TypeScript** and **Java**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ilyas-0077B5?style=flat&logo=linkedin)](https://www.linkedin.com)
[![Challenge](https://img.shields.io/badge/%23100DaysOfDSA-Active-success)](#)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)](#)
[![Java](https://img.shields.io/badge/Language-Java-ED8B00?logo=openjdk&logoColor=white)](#)

---

## 🎯 Mission & Philosophy

Most developers struggle with technical interviews because they memorize solutions blindly.  
This 100-day journey is built on **First-Principles Thinking**:
1. **Physical Definitions First:** Understanding *why* a data structure or variable exists before writing syntax.
2. **Search Space Elimination (Design Thinking):** Learning how algorithms prune bad combinations instead of guessing.
3. **Dual-Language Polyglot:** Modern web implementations in **TypeScript** alongside enterprise OOP in **Java**.

Read the full pedagogical blueprint in [CONTENT_FRAMEWORK.md](CONTENT_FRAMEWORK.md) and the 100-day roadmap in [100-days-dsa-strategy-plan.md](100-days-dsa-strategy-plan.md).

---

## 📅 Progress Tracker

### Phase 1: Complexity & Linear Fundamentals (Days 1–15)
| Day | Topic | LeetCode / Category | TypeScript | Java | Visual Carousel |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **01** | **Big-O, Big-$\Omega$, Big-$\Theta$ & Dropping Constants** | Asymptotic Analysis | [TS](content/day-01-big-o-notation/complexity_examples.ts) | [Java](content/day-01-big-o-notation/ComplexityExamples.java) | [PDF](content/day-01-big-o-notation/carousel.pdf) |
| **02** | Visualizing Common Runtimes ($O(1) \to O(2^N)$) | Runtime Curves | Pending | Pending | Pending |
| **03** | Space vs. Time Complexity: Call Stack vs Memory | Memory Layouts | Pending | Pending | Pending |
| **04** | Static Arrays vs. Dynamic Arrays (Resizing Physics) | Memory Layouts | Pending | Pending | Pending |
| **05** | Contains Duplicate (Hash Set vs Array) | LeetCode 217 | Pending | Pending | Pending |
| **06** | Singly Linked List: Node Structure & Pointers | Linked Lists | Pending | Pending | Pending |
| **07** | Doubly Linked List & Sentinel (Dummy) Head | Linked Lists | Pending | Pending | Pending |
| **08** | Reverse Linked List | LeetCode 206 | Pending | Pending | Pending |
| **09** | Linked List Cycle Detection (Floyd's Tortoise & Hare) | LeetCode 141 | Pending | Pending | Pending |
| **10** | Stacks: LIFO Principle & Call Stack Memory | Stacks | Pending | Pending | Pending |
| **11** | Valid Parentheses | LeetCode 20 | Pending | Pending | Pending |
| **12** | Queues: FIFO Principle & Buffer Implementation | Queues | Pending | Pending | Pending |
| **13** | Implement Queue using Stacks | LeetCode 232 | Pending | Pending | Pending |
| **14** | Hash Tables: Hash Functions & Collision Resolution | Hash Tables | Pending | Pending | Pending |
| **15** | Two Sum & Group Anagrams | LeetCode 1 & 49 | Pending | Pending | Pending |

*(Days 16–100 covering Sorting, Searching, Trees, Graphs, Advanced Data Structures, and Dynamic Programming are documented in [100-days-dsa-strategy-plan.md](100-days-dsa-strategy-plan.md)).*

---

## 🛠️ How to Run the Code

### TypeScript
Prerequisites: Node.js (v18+)
```bash
# Run Day 1 TypeScript demo
npx ts-node content/day-01-big-o-notation/complexity_examples.ts
```

### Java
Prerequisites: JDK 17+ (tested on OpenJDK 23)
```bash
# Compile and run Day 1 Java demo
cd content/day-01-big-o-notation
javac ComplexityExamples.java
java ComplexityExamples
```

---

## 🎨 Compiling Visual Carousels

Visual PDF carousels are built using modern HTML/CSS and compiled with headless Chrome:
```bash
./build.py content/day-01-big-o-notation/carousel.html content/day-01-big-o-notation/carousel.pdf
```

---

## 👤 Author

**Ilyas**  
* Full-Stack Software Engineer (TypeScript, Node.js, React & Java)  
* Documenting the complete journey to master Computer Science & Technical Interview Patterns.
