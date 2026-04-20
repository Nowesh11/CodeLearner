export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Topic {
  id: string;
  title: string;
  description: string;
  chapter: number;
}

export interface Chapter {
  id: string;
  title: string;
  icon: string;
  topics: Topic[];
}

export interface Language {
  id: string;
  name: string;
  icon: string;
  monacoLang: string;
  starterCode: string;
}

export const LANGUAGES: Language[] = [
  {
    id: 'java',
    name: 'Java',
    icon: '☕',
    monacoLang: 'java',
    starterCode: `public class Solution {
    public static void main(String[] args) {
        // Write your solution here
        
    }
}`,
  },
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    monacoLang: 'python',
    starterCode: `def solution():
    # Write your solution here
    pass

if __name__ == "__main__":
    solution()`,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: '🟨',
    monacoLang: 'javascript',
    starterCode: `function solution() {
    // Write your solution here
    
}

solution();`,
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: '⚡',
    monacoLang: 'cpp',
    starterCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    // Write your solution here
    
    return 0;
}`,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: '🔷',
    monacoLang: 'typescript',
    starterCode: `function solution(): void {
    // Write your solution here
    
}

solution();`,
  },
];

export const CURRICULUM: Chapter[] = [
  {
    id: 'basics',
    title: 'Java Basics',
    icon: '🌱',
    topics: [
      { id: 'hello-world', title: 'Hello World & Print Statements', description: 'System.out.println, output formatting', chapter: 1 },
      { id: 'variables', title: 'Variables & Data Types', description: 'int, double, String, boolean, char', chapter: 1 },
      { id: 'operators', title: 'Operators & Expressions', description: 'Arithmetic, comparison, logical operators', chapter: 1 },
      { id: 'type-casting', title: 'Type Casting & Conversion', description: 'Implicit and explicit casting', chapter: 1 },
      { id: 'input', title: 'User Input (Scanner)', description: 'Reading input from console with Scanner', chapter: 1 },
      { id: 'strings', title: 'String Basics', description: 'String methods, concatenation, length', chapter: 1 },
    ],
  },
  {
    id: 'control-flow',
    title: 'Control Flow',
    icon: '🔀',
    topics: [
      { id: 'if-else', title: 'If-Else Statements', description: 'Conditional logic and branching', chapter: 2 },
      { id: 'switch', title: 'Switch Statements', description: 'Switch-case for multiple conditions', chapter: 2 },
      { id: 'for-loop', title: 'For Loops', description: 'Classic for loop, enhanced for loop', chapter: 2 },
      { id: 'while-loop', title: 'While & Do-While Loops', description: 'Loop variations and control', chapter: 2 },
      { id: 'break-continue', title: 'Break & Continue', description: 'Loop control statements', chapter: 2 },
      { id: 'nested-loops', title: 'Nested Loops', description: 'Loops inside loops, patterns', chapter: 2 },
    ],
  },
  {
    id: 'methods',
    title: 'Methods & Functions',
    icon: '⚙️',
    topics: [
      { id: 'method-basics', title: 'Method Declaration & Calling', description: 'void methods, return types', chapter: 3 },
      { id: 'parameters', title: 'Parameters & Arguments', description: 'Passing data to methods', chapter: 3 },
      { id: 'return-values', title: 'Return Values', description: 'Returning data from methods', chapter: 3 },
      { id: 'overloading', title: 'Method Overloading', description: 'Multiple methods with same name', chapter: 3 },
      { id: 'recursion', title: 'Recursion', description: 'Methods that call themselves', chapter: 3 },
      { id: 'scope', title: 'Variable Scope', description: 'Local vs instance variables', chapter: 3 },
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays',
    icon: '📦',
    topics: [
      { id: 'array-basics', title: '1D Arrays', description: 'Declaration, initialization, access', chapter: 4 },
      { id: 'array-methods', title: 'Array Operations', description: 'Sorting, searching, copying', chapter: 4 },
      { id: '2d-arrays', title: '2D Arrays & Matrices', description: 'Multi-dimensional arrays', chapter: 4 },
      { id: 'array-strings', title: 'Arrays with Strings', description: 'String arrays and manipulation', chapter: 4 },
      { id: 'varargs', title: 'Varargs', description: 'Variable-length arguments', chapter: 4 },
    ],
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    icon: '🏗️',
    topics: [
      { id: 'classes', title: 'Classes & Objects', description: 'Defining classes, creating objects', chapter: 5 },
      { id: 'constructors', title: 'Constructors', description: 'Default and parameterized constructors', chapter: 5 },
      { id: 'encapsulation', title: 'Encapsulation', description: 'Private fields, getters/setters', chapter: 5 },
      { id: 'inheritance', title: 'Inheritance', description: 'extends, super, method overriding', chapter: 5 },
      { id: 'polymorphism', title: 'Polymorphism', description: 'Runtime and compile-time polymorphism', chapter: 5 },
      { id: 'interfaces', title: 'Interfaces', description: 'Interface definition and implementation', chapter: 5 },
      { id: 'abstract', title: 'Abstract Classes', description: 'Abstract methods and classes', chapter: 5 },
      { id: 'static', title: 'Static Members', description: 'Static variables, methods, blocks', chapter: 5 },
    ],
  },
  {
    id: 'strings-advanced',
    title: 'String Manipulation',
    icon: '✏️',
    topics: [
      { id: 'string-methods', title: 'String Methods Deep Dive', description: 'substring, indexOf, replace, split', chapter: 6 },
      { id: 'stringbuilder', title: 'StringBuilder & StringBuffer', description: 'Mutable string operations', chapter: 6 },
      { id: 'regex', title: 'Regular Expressions', description: 'Pattern matching with regex', chapter: 6 },
      { id: 'string-problems', title: 'String Problems & Patterns', description: 'Common interview string problems', chapter: 6 },
    ],
  },
  {
    id: 'collections',
    title: 'Collections Framework',
    icon: '📚',
    topics: [
      { id: 'arraylist', title: 'ArrayList', description: 'Dynamic arrays in Java', chapter: 7 },
      { id: 'linkedlist', title: 'LinkedList', description: 'Linked list implementation', chapter: 7 },
      { id: 'hashmap', title: 'HashMap & HashSet', description: 'Key-value pairs and unique sets', chapter: 7 },
      { id: 'treemap', title: 'TreeMap & TreeSet', description: 'Sorted collections', chapter: 7 },
      { id: 'stack-queue', title: 'Stack & Queue', description: 'Stack and Queue interfaces', chapter: 7 },
      { id: 'priority-queue', title: 'PriorityQueue', description: 'Heap-based priority queue', chapter: 7 },
      { id: 'collections-utils', title: 'Collections Utility Class', description: 'sort, reverse, shuffle, min, max', chapter: 7 },
      { id: 'iterators', title: 'Iterators & ListIterators', description: 'Traversing collections', chapter: 7 },
    ],
  },
  {
    id: 'exceptions',
    title: 'Exception Handling',
    icon: '⚠️',
    topics: [
      { id: 'try-catch', title: 'Try-Catch-Finally', description: 'Handling exceptions gracefully', chapter: 8 },
      { id: 'custom-exceptions', title: 'Custom Exceptions', description: 'Creating your own exceptions', chapter: 8 },
      { id: 'throws', title: 'Throws Declaration', description: 'Propagating exceptions', chapter: 8 },
    ],
  },
  {
    id: 'generics',
    title: 'Generics',
    icon: '🧬',
    topics: [
      { id: 'generic-classes', title: 'Generic Classes', description: 'Type-parameterized classes', chapter: 9 },
      { id: 'generic-methods', title: 'Generic Methods', description: 'Type-parameterized methods', chapter: 9 },
      { id: 'wildcards', title: 'Wildcards', description: 'Upper and lower bounded wildcards', chapter: 9 },
    ],
  },
  {
    id: 'functional',
    title: 'Functional Java (Java 8+)',
    icon: '🎯',
    topics: [
      { id: 'lambda', title: 'Lambda Expressions', description: 'Anonymous functions in Java', chapter: 10 },
      { id: 'streams', title: 'Streams API', description: 'map, filter, reduce, collect', chapter: 10 },
      { id: 'optional', title: 'Optional Class', description: 'Handling null values safely', chapter: 10 },
      { id: 'functional-interfaces', title: 'Functional Interfaces', description: 'Predicate, Function, Consumer, Supplier', chapter: 10 },
    ],
  },
  {
    id: 'dsa-basics',
    title: 'DSA: Fundamentals',
    icon: '🔢',
    topics: [
      { id: 'complexity', title: 'Big O Complexity', description: 'Time and space complexity analysis', chapter: 11 },
      { id: 'two-pointers', title: 'Two Pointers Pattern', description: 'Left-right pointer techniques', chapter: 11 },
      { id: 'sliding-window', title: 'Sliding Window', description: 'Fixed and variable size windows', chapter: 11 },
      { id: 'prefix-sum', title: 'Prefix Sum', description: 'Range queries with prefix arrays', chapter: 11 },
      { id: 'binary-search', title: 'Binary Search', description: 'Searching in sorted arrays', chapter: 11 },
    ],
  },
  {
    id: 'linked-lists',
    title: 'DSA: Linked Lists',
    icon: '🔗',
    topics: [
      { id: 'll-basics', title: 'Singly Linked List', description: 'Node-based list implementation', chapter: 12 },
      { id: 'll-doubly', title: 'Doubly Linked List', description: 'Bi-directional linked list', chapter: 12 },
      { id: 'll-operations', title: 'LL Operations', description: 'Reverse, cycle detection, merge', chapter: 12 },
      { id: 'll-patterns', title: 'Fast & Slow Pointers', description: 'Floyd\'s cycle detection, middle node', chapter: 12 },
    ],
  },
  {
    id: 'stacks-queues',
    title: 'DSA: Stacks & Queues',
    icon: '📊',
    topics: [
      { id: 'stack-impl', title: 'Stack Implementation', description: 'Stack from scratch and use cases', chapter: 13 },
      { id: 'queue-impl', title: 'Queue Implementation', description: 'Queue, circular queue, deque', chapter: 13 },
      { id: 'monotonic', title: 'Monotonic Stack/Queue', description: 'Next greater/smaller element patterns', chapter: 13 },
    ],
  },
  {
    id: 'trees',
    title: 'DSA: Trees',
    icon: '🌳',
    topics: [
      { id: 'binary-tree', title: 'Binary Trees', description: 'Tree structure and traversals', chapter: 14 },
      { id: 'bst', title: 'Binary Search Trees', description: 'BST insert, delete, search', chapter: 14 },
      { id: 'tree-traversal', title: 'DFS & BFS Traversal', description: 'Inorder, preorder, postorder, level-order', chapter: 14 },
      { id: 'tree-problems', title: 'Tree Problems', description: 'Height, diameter, LCA, path sum', chapter: 14 },
      { id: 'avl', title: 'AVL Trees', description: 'Self-balancing binary search trees', chapter: 14 },
      { id: 'heap', title: 'Heaps & Heap Sort', description: 'Min-heap, max-heap, priority queue', chapter: 14 },
      { id: 'trie', title: 'Trie (Prefix Tree)', description: 'Word search and prefix problems', chapter: 14 },
    ],
  },
  {
    id: 'graphs',
    title: 'DSA: Graphs',
    icon: '🕸️',
    topics: [
      { id: 'graph-basics', title: 'Graph Representation', description: 'Adjacency list, matrix, edge list', chapter: 15 },
      { id: 'graph-bfs', title: 'BFS on Graphs', description: 'Shortest path, level-order traversal', chapter: 15 },
      { id: 'graph-dfs', title: 'DFS on Graphs', description: 'Cycle detection, connected components', chapter: 15 },
      { id: 'topological', title: 'Topological Sort', description: 'Kahn\'s algorithm and DFS approach', chapter: 15 },
      { id: 'dijkstra', title: 'Dijkstra\'s Algorithm', description: 'Shortest path in weighted graphs', chapter: 15 },
      { id: 'union-find', title: 'Union-Find (DSU)', description: 'Disjoint set union for connectivity', chapter: 15 },
      { id: 'mst', title: 'Minimum Spanning Tree', description: 'Prim\'s and Kruskal\'s algorithm', chapter: 15 },
    ],
  },
  {
    id: 'sorting',
    title: 'DSA: Sorting Algorithms',
    icon: '🔃',
    topics: [
      { id: 'bubble', title: 'Bubble Sort', description: 'Simple comparison-based sorting', chapter: 16 },
      { id: 'selection', title: 'Selection Sort', description: 'In-place comparison sort', chapter: 16 },
      { id: 'insertion', title: 'Insertion Sort', description: 'Builds sorted array one element at a time', chapter: 16 },
      { id: 'merge-sort', title: 'Merge Sort', description: 'Divide and conquer sorting', chapter: 16 },
      { id: 'quick-sort', title: 'Quick Sort', description: 'Partition-based sorting', chapter: 16 },
      { id: 'counting-sort', title: 'Counting & Radix Sort', description: 'Non-comparison based sorting', chapter: 16 },
    ],
  },
  {
    id: 'dp',
    title: 'Dynamic Programming',
    icon: '🧠',
    topics: [
      { id: 'dp-intro', title: 'DP Introduction & Memoization', description: 'Top-down DP with memoization', chapter: 17 },
      { id: 'dp-tabulation', title: 'Tabulation (Bottom-Up DP)', description: 'Iterative DP approach', chapter: 17 },
      { id: 'dp-1d', title: '1D DP Problems', description: 'Fibonacci, climbing stairs, house robber', chapter: 17 },
      { id: 'dp-2d', title: '2D DP Problems', description: 'Grid problems, unique paths', chapter: 17 },
      { id: 'dp-knapsack', title: 'Knapsack Patterns', description: '0/1 knapsack, unbounded knapsack', chapter: 17 },
      { id: 'dp-subsequence', title: 'Subsequence Problems', description: 'LCS, LIS, edit distance', chapter: 17 },
      { id: 'dp-string', title: 'DP on Strings', description: 'Palindrome, string matching DP', chapter: 17 },
      { id: 'dp-tree', title: 'DP on Trees', description: 'Tree DP, path problems', chapter: 17 },
      { id: 'dp-interval', title: 'Interval DP', description: 'Matrix chain, burst balloons', chapter: 17 },
      { id: 'dp-bitmask', title: 'Bitmask DP', description: 'State compression DP', chapter: 17 },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Patterns',
    icon: '🚀',
    topics: [
      { id: 'backtracking', title: 'Backtracking', description: 'N-Queens, permutations, subsets', chapter: 18 },
      { id: 'greedy', title: 'Greedy Algorithms', description: 'Interval scheduling, activity selection', chapter: 18 },
      { id: 'divide-conquer', title: 'Divide & Conquer', description: 'Breaking problems into subproblems', chapter: 18 },
      { id: 'bit-manipulation', title: 'Bit Manipulation', description: 'Bitwise operations and tricks', chapter: 18 },
      { id: 'math-patterns', title: 'Math & Number Theory', description: 'GCD, LCM, primes, modular arithmetic', chapter: 18 },
    ],
  },
];

export const DIFFICULTY_CONFIG = {
  easy: { label: 'Easy', color: '#00ff88', bg: '#00ff8820', border: '#00ff8840' },
  medium: { label: 'Medium', color: '#ff9500', bg: '#ff950020', border: '#ff950040' },
  hard: { label: 'Hard', color: '#ff4757', bg: '#ff475720', border: '#ff475740' },
};
