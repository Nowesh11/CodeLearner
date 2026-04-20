# CodePath — Master Java & DSA with AI

An AI-powered coding practice platform built with Next.js. Learn Java from absolute basics to Dynamic Programming with Gemini AI feedback.

## Features

- 🎯 **18 Chapters** covering everything from Hello World to Bitmask DP
- 💻 **Monaco Editor** — full VS Code experience with syntax highlighting and error detection
- 🤖 **Gemini AI** — generates questions, reviews your code, teaches concepts
- 🌍 **5 Languages** — Java, Python, JavaScript, C++, TypeScript
- 📊 **3 Difficulty Levels** — Easy, Medium, Hard
- ⚡ **No Database** — fully static, stores API key in localStorage

## Getting Started

### 1. Get Free Gemini API Key

Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
- Sign in with Google
- Click "Create API Key"
- Copy the key (starts with `AIza...`)

**Free Tier Limits:**
- ✅ 15 requests per minute
- ✅ 1,500 requests per day  
- ✅ Gemini 1.5 Flash — fast and smart
- ✅ Completely free, no credit card needed

### 2. Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Deploy to Vercel

**Option A: Vercel CLI**
```bash
npm install -g vercel
vercel deploy
```

**Option B: GitHub + Vercel Dashboard**
1. Push this code to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import your GitHub repo
4. Click "Deploy" — no environment variables needed!

## Usage

1. Enter your Gemini API key on the home page (saved in browser)
2. Select your language (default: Java)
3. Choose a chapter and topic from the curriculum
4. Pick a difficulty: Easy / Medium / Hard
5. Click **Generate Question** — AI creates a fresh coding problem
6. Write your solution in the Monaco Editor
7. Click **Check My Code** — Gemini reviews and teaches you
8. Use **Learn tab** to understand concepts
9. **Hints tab** reveals progressive hints
10. **Solution tab** shows AI-generated answer with explanation

## Curriculum

| # | Chapter | Topics |
|---|---------|--------|
| 1 | Java Basics | Variables, Types, I/O, Strings |
| 2 | Control Flow | If/Else, Loops, Switch |
| 3 | Methods | Parameters, Recursion, Scope |
| 4 | Arrays | 1D, 2D, Operations |
| 5 | OOP | Classes, Inheritance, Interfaces |
| 6 | Strings | Methods, StringBuilder, Regex |
| 7 | Collections | ArrayList, HashMap, Stack, Queue |
| 8 | Exceptions | Try-Catch, Custom Exceptions |
| 9 | Generics | Generic Classes, Wildcards |
| 10 | Functional Java | Lambdas, Streams, Optional |
| 11 | DSA Fundamentals | Big O, Two Pointers, Sliding Window, Binary Search |
| 12 | Linked Lists | Singly, Doubly, Fast/Slow Pointers |
| 13 | Stacks & Queues | Implementation, Monotonic Stack |
| 14 | Trees | BST, DFS/BFS, Heap, Trie |
| 15 | Graphs | BFS, DFS, Dijkstra, Union-Find |
| 16 | Sorting | Bubble, Merge, Quick, Counting |
| 17 | Dynamic Programming | 1D, 2D, Knapsack, Subsequence, Bitmask |
| 18 | Advanced Patterns | Backtracking, Greedy, Bit Manipulation |

## Tech Stack

- **Next.js 14** — React framework
- **Monaco Editor** — VS Code's editor in the browser
- **Gemini 1.5 Flash API** — AI for questions and code review
- **Tailwind CSS** — Styling
- **Vercel** — Deployment (zero config)

## API Usage Tips

With 1,500 free requests/day:
- 1 question generation = 1 request
- 1 code review = 1 request  
- 1 concept explanation = 1 request
- 1 solution generation = 1 request

**That's ~375 full practice sessions per day — more than enough!**
