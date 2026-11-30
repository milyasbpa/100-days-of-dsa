# #100DaysOfDSA: Content Framework & Style Guide

A binding set of pedagogical rules, structural guidelines, and publishing standards to ensure every post from **Day 1 to Day 100** maintains consistent quality, tone, and rigor.

---

## 1. Publishing & Language Standards

* **Content Language:** **English** (conversational, crystal-clear, zero academic snobbery).
* **Code Standard:** **TypeScript / JavaScript** (strict typing, clean variable names, annotated comments).
* **Target Audience:** Junior to Mid-level software engineers, engineering managers, and recruiters.
* **The "Feynman Standard":** Every concept must be explained from physical definitions first. Never introduce syntax or variables without explaining *why* they physically exist.

---

## 2. The 5-Pillar Pedagogical Framework

Every daily post and carousel must follow these 5 chronological phases:

```mermaid
flowchart LR
    P1["1. Physical Definition\n(Deconstruct the Clue)"] --> P2["2. Design Thinking\n(Search Space Elimination)"]
    P2 --> P3["3. The Variables\n(CS Roles: Navigators & Holders)"]
    P3 --> P4["4. Engine & Alarm\n(Loops & Constraints)"]
    P4 --> P5["5. The Reaction\n(Who moves & Why)"]
```

### Pillar 1: Deconstruct the Problem Clue
* Start directly with the raw problem statement or concept.
* Highlight the core keyword (e.g., *"Sorted"*, *"Substring"*, *"Contiguous"*, *"Worst-case"*).
* Define what that word means in **physical, real-world terms** before touching code.

### Pillar 2: Design Thinking (Search Space Elimination)
* **Never use trial-and-error teaching** (do not say *"Let's try Option A... oh it failed, so use Option B"*).
* State what the total search space is (e.g., $N^2$ combinations).
* Identify the **"Gift"** the problem gave us (e.g., monotonicity, unique keys, LIFO structure).
* Explain how the chosen setup prunes the maximum number of wrong answers in a single step (e.g., corner pointers pruning an entire row of invalid pairs).

### Pillar 3: Deriving Variables (Sajaniemi's CS Roles)
Do not introduce variables arbitrarily. Variables must emerge from their functional CS roles:
1. **Navigators / Pointers (Steppers & Walkers):** Where are we looking right now? (`left`, `right`, `i`, `node`).
2. **Holders / Memory (Accumulators & Most-Wanted):** What score, measurement, or history are we recording? (`maxLen`, `currentSum`, `seen`).
3. **Constants / Target:** What is the fixed benchmark? (`target`, `threshold`).

### Pillar 4: The Engine (Loop Selection)
Explain the physics of the loop:
* **`for` loop:** Use when advancing across a known, fixed sequence one step at a time.
* **`while` loop:** Use when advancement depends on dynamic boundary conditions (e.g., until two pointers meet or a queue is empty).

### Pillar 5: Alarm & Reaction (State Correction)
* **The Alarm:** What condition indicates that a rule has been violated or target reached?
* **The Reaction:** Who moves to fix it, and **why that specific variable?** (e.g., why decrement `right` instead of incrementing `left`).

---

## 3. LinkedIn Carousel Structure (1080x1350px)

Every carousel must contain **4 to 5 slides** adhering to this layout:

* **Slide 1: The Hook & Physical Concept**  
  Bold title, problem difficulty tag, and the real-world definition of the core keyword.
* **Slide 2: The Design Thinking & Search Space**  
  Visual diagram of the data structure and how our strategy eliminates invalid possibilities.
* **Slide 3: The Engine & Movement Walkthrough**  
  Visual state progression showing how Navigators step through the structure.
* **Slide 4: The TypeScript Implementation**  
  Syntax-highlighted code where every line directly corresponds to the steps explained on Slides 2 & 3.
* **Slide 5: Big-O Complexity & Key Takeaway**  
  Time & Space complexity explained via operation counts + curated practice question.

---

## 4. Standard LinkedIn Caption Formula

Every daily post caption must follow this template:

```text
[LINE 1 - THE HOOK]: [Bold question or common misconception about today's topic]
[LINE 2]: Here is the first-principles breakdown so it finally clicks:

[SECTION 1: THE CORE CLUE & DEFINITION]
• What the concept actually means physically.
• The hidden assumption most beginners miss.

[SECTION 2: THE DESIGN THINKING ENGINE]
• Why we structure the solution this way (pruning search space).
• How Navigators & Holders work together.

[SECTION 3: CAROUSEL OUTLINE]
Swipe through the carousel below for:
- 📌 Visual state-by-state diagram
- 💻 Clean TypeScript implementation
- 📊 Big-O complexity trade-offs
- 🎯 The curated interview question of the day

---
💡 Day [X] of #100DaysOfDSA — documenting computer science & algorithm patterns from first principles.
⭐ Full open-source notes & TypeScript templates on my GitHub (link in first comment).
🚀 Actively preparing for Software Engineering roles — open to connections!

#SoftwareEngineering #TypeScript #DataStructures #Algorithms #LeetCode #CodingInterview #TechInterviews #100DaysOfCode
```

---

## 5. Definition of Done for Each Day

A day's content package is only complete when:
1. Markdown study notes are saved in `content/day-XX-[topic]/README.md`.
2. A 1080x1350 carousel is compiled into `content/day-XX-[topic]/carousel.pdf`.
3. The ready-to-paste caption is saved in `content/day-XX-[topic]/caption.txt`.
