import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const topics = [
  "Arrays & Strings",
  "Two Pointers",
  "Sliding Window",
  "Matrix",
  "Hashing",
  "Sorting & Searching",
  "Intervals",
  "Stack & Queue",
  "Prefix Sum",
  "Linked List",
  "Binary Tree",
  "Graphs",
  "Trie",
  "Backtracking",
  "Divide & Conquer",
  "Kadane's Algorithm",
  "Heap / Priority Queue",
  "Bit Manipulation",
  "Math",
  "Dynamic Programming"
];

const questions = [
  {
    "topic": "Arrays & Strings",
    "title": "Merge Sorted Array",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/merge-sorted-array/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Remove Element",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/remove-element/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Remove Duplicates from Sorted Array",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Remove Duplicates from Sorted Array II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Majority Element",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Boyer-Moore",
    "url": "https://leetcode.com/problems/majority-element/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Rotate Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Array Rotation",
    "url": "https://leetcode.com/problems/rotate-array/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Best Time to Buy and Sell Stock",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Best Time to Buy and Sell Stock II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Jump Game",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/jump-game/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Jump Game II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "H-Index",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Counting",
    "url": "https://leetcode.com/problems/h-index/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Insert Delete GetRandom O(1)",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/insert-delete-getrandom-o1/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Product of Array Except Self",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Prefix/Suffix Product",
    "url": "https://leetcode.com/problems/product-of-array-except-self/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Gas Station",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/gas-station/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Candy",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Greedy",
    "url": "https://leetcode.com/problems/candy/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Trapping Rain Water",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/trapping-rain-water/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Roman to Integer",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "String",
    "url": "https://leetcode.com/problems/roman-to-integer/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Integer to Roman",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "String",
    "url": "https://leetcode.com/problems/integer-to-roman/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Length of Last Word",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "String",
    "url": "https://leetcode.com/problems/length-of-last-word/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Longest Common Prefix",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "String",
    "url": "https://leetcode.com/problems/longest-common-prefix/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Reverse Words in a String",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "String",
    "url": "https://leetcode.com/problems/reverse-words-in-a-string/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Zigzag Conversion",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "String Simulation",
    "url": "https://leetcode.com/problems/zigzag-conversion/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Find the Index of the First Occurrence in a String",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "String Matching",
    "url": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"
  },
  {
    "topic": "Arrays & Strings",
    "title": "Text Justification",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "String Simulation",
    "url": "https://leetcode.com/problems/text-justification/"
  },
  {
    "topic": "Two Pointers",
    "title": "Valid Palindrome",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    "topic": "Two Pointers",
    "title": "Is Subsequence",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/is-subsequence/"
  },
  {
    "topic": "Two Pointers",
    "title": "Two Sum II - Input Array Is Sorted",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"
  },
  {
    "topic": "Two Pointers",
    "title": "Container With Most Water",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/container-with-most-water/"
  },
  {
    "topic": "Two Pointers",
    "title": "3Sum",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/3sum/"
  },
  {
    "topic": "Sliding Window",
    "title": "Minimum Size Subarray Sum",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Sliding Window",
    "url": "https://leetcode.com/problems/minimum-size-subarray-sum/"
  },
  {
    "topic": "Sliding Window",
    "title": "Longest Substring Without Repeating Characters",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Sliding Window",
    "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    "topic": "Sliding Window",
    "title": "Substring with Concatenation of All Words",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Sliding Window",
    "url": "https://leetcode.com/problems/substring-with-concatenation-of-all-words/"
  },
  {
    "topic": "Sliding Window",
    "title": "Minimum Window Substring",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Sliding Window",
    "url": "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    "topic": "Matrix",
    "title": "Valid Sudoku",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Matrix Hashing",
    "url": "https://leetcode.com/problems/valid-sudoku/"
  },
  {
    "topic": "Matrix",
    "title": "Spiral Matrix",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Matrix Traversal",
    "url": "https://leetcode.com/problems/spiral-matrix/"
  },
  {
    "topic": "Matrix",
    "title": "Rotate Image",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Matrix Rotation",
    "url": "https://leetcode.com/problems/rotate-image/"
  },
  {
    "topic": "Matrix",
    "title": "Set Matrix Zeroes",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "In-place Matrix",
    "url": "https://leetcode.com/problems/set-matrix-zeroes/"
  },
  {
    "topic": "Matrix",
    "title": "Game of Life",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "In-place Matrix",
    "url": "https://leetcode.com/problems/game-of-life/"
  },
  {
    "topic": "Hashing",
    "title": "Ransom Note",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/ransom-note/"
  },
  {
    "topic": "Hashing",
    "title": "Isomorphic Strings",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/isomorphic-strings/"
  },
  {
    "topic": "Hashing",
    "title": "Word Pattern",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/word-pattern/"
  },
  {
    "topic": "Hashing",
    "title": "Valid Anagram",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/valid-anagram/"
  },
  {
    "topic": "Hashing",
    "title": "Group Anagrams",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/group-anagrams/"
  },
  {
    "topic": "Hashing",
    "title": "Two Sum",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/two-sum/"
  },
  {
    "topic": "Hashing",
    "title": "Happy Number",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Set",
    "url": "https://leetcode.com/problems/happy-number/"
  },
  {
    "topic": "Hashing",
    "title": "Contains Duplicate II",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/contains-duplicate-ii/"
  },
  {
    "topic": "Hashing",
    "title": "Longest Consecutive Sequence",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Hash Set",
    "url": "https://leetcode.com/problems/longest-consecutive-sequence/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Search Insert Position",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/search-insert-position/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Search a 2D Matrix",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/search-a-2d-matrix/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Find Peak Element",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/find-peak-element/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Search in Rotated Sorted Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Find First and Last Position of Element in Sorted Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Find Minimum in Rotated Sorted Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Median of Two Sorted Arrays",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    "topic": "Sorting & Searching",
    "title": "Sort Colors",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Dutch National Flag",
    "url": "https://leetcode.com/problems/sort-colors/"
  },
  {
    "topic": "Intervals",
    "title": "Summary Ranges",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Intervals",
    "url": "https://leetcode.com/problems/summary-ranges/"
  },
  {
    "topic": "Intervals",
    "title": "Merge Intervals",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Intervals",
    "url": "https://leetcode.com/problems/merge-intervals/"
  },
  {
    "topic": "Intervals",
    "title": "Insert Interval",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Intervals",
    "url": "https://leetcode.com/problems/insert-interval/"
  },
  {
    "topic": "Intervals",
    "title": "Minimum Number of Arrows to Burst Balloons",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Greedy Intervals",
    "url": "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/"
  },
  {
    "topic": "Stack & Queue",
    "title": "Valid Parentheses",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Stack",
    "url": "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    "topic": "Stack & Queue",
    "title": "Simplify Path",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Stack",
    "url": "https://leetcode.com/problems/simplify-path/"
  },
  {
    "topic": "Stack & Queue",
    "title": "Min Stack",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Stack Design",
    "url": "https://leetcode.com/problems/min-stack/"
  },
  {
    "topic": "Stack & Queue",
    "title": "Evaluate Reverse Polish Notation",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Stack",
    "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/"
  },
  {
    "topic": "Stack & Queue",
    "title": "Basic Calculator",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Stack",
    "url": "https://leetcode.com/problems/basic-calculator/"
  },
  {
    "topic": "Prefix Sum",
    "title": "Range Sum Query - Immutable",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Prefix Sum",
    "url": "https://leetcode.com/problems/range-sum-query-immutable/"
  },
  {
    "topic": "Prefix Sum",
    "title": "Subarray Sum Equals K",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Prefix Sum + Hash Map",
    "url": "https://leetcode.com/problems/subarray-sum-equals-k/"
  },
  {
    "topic": "Prefix Sum",
    "title": "Contiguous Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Prefix Sum + Hash Map",
    "url": "https://leetcode.com/problems/contiguous-array/"
  },
  {
    "topic": "Linked List",
    "title": "Linked List Cycle",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Fast Slow Pointers",
    "url": "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    "topic": "Linked List",
    "title": "Add Two Numbers",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Linked List",
    "url": "https://leetcode.com/problems/add-two-numbers/"
  },
  {
    "topic": "Linked List",
    "title": "Merge Two Sorted Lists",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Linked List",
    "url": "https://leetcode.com/problems/merge-two-sorted-lists/"
  },
  {
    "topic": "Linked List",
    "title": "Copy List with Random Pointer",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Hash Map",
    "url": "https://leetcode.com/problems/copy-list-with-random-pointer/"
  },
  {
    "topic": "Linked List",
    "title": "Reverse Linked List II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Linked List Reversal",
    "url": "https://leetcode.com/problems/reverse-linked-list-ii/"
  },
  {
    "topic": "Linked List",
    "title": "Reverse Nodes in k-Group",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Linked List Reversal",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/"
  },
  {
    "topic": "Linked List",
    "title": "Remove Nth Node From End of List",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Two Pointers",
    "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
  },
  {
    "topic": "Linked List",
    "title": "Remove Duplicates from Sorted List II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Linked List",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/"
  },
  {
    "topic": "Linked List",
    "title": "Rotate List",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Linked List",
    "url": "https://leetcode.com/problems/rotate-list/"
  },
  {
    "topic": "Linked List",
    "title": "Partition List",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Linked List",
    "url": "https://leetcode.com/problems/partition-list/"
  },
  {
    "topic": "Linked List",
    "title": "LRU Cache",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Design",
    "url": "https://leetcode.com/problems/lru-cache/"
  },
  {
    "topic": "Binary Tree",
    "title": "Maximum Depth of Binary Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Same Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/same-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Invert Binary Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/invert-binary-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Symmetric Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/symmetric-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Tree Construction",
    "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"
  },
  {
    "topic": "Binary Tree",
    "title": "Construct Binary Tree from Inorder and Postorder Traversal",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Tree Construction",
    "url": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"
  },
  {
    "topic": "Binary Tree",
    "title": "Populating Next Right Pointers in Each Node II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/"
  },
  {
    "topic": "Binary Tree",
    "title": "Flatten Binary Tree to Linked List",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Tree DFS",
    "url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/"
  },
  {
    "topic": "Binary Tree",
    "title": "Path Sum",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/path-sum/"
  },
  {
    "topic": "Binary Tree",
    "title": "Sum Root to Leaf Numbers",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/sum-root-to-leaf-numbers/"
  },
  {
    "topic": "Binary Tree",
    "title": "Binary Tree Maximum Path Sum",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/"
  },
  {
    "topic": "Binary Tree",
    "title": "Binary Search Tree Iterator",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BST",
    "url": "https://leetcode.com/problems/binary-search-tree-iterator/"
  },
  {
    "topic": "Binary Tree",
    "title": "Count Complete Tree Nodes",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Binary Search Tree",
    "url": "https://leetcode.com/problems/count-complete-tree-nodes/"
  },
  {
    "topic": "Binary Tree",
    "title": "Lowest Common Ancestor of a Binary Tree",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DFS",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Binary Tree Right Side View",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/binary-tree-right-side-view/"
  },
  {
    "topic": "Binary Tree",
    "title": "Average of Levels in Binary Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/average-of-levels-in-binary-tree/"
  },
  {
    "topic": "Binary Tree",
    "title": "Binary Tree Level Order Traversal",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/"
  },
  {
    "topic": "Binary Tree",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"
  },
  {
    "topic": "Binary Tree",
    "title": "Minimum Absolute Difference in BST",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "BST Inorder",
    "url": "https://leetcode.com/problems/minimum-absolute-difference-in-bst/"
  },
  {
    "topic": "Binary Tree",
    "title": "Kth Smallest Element in a BST",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BST Inorder",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/"
  },
  {
    "topic": "Binary Tree",
    "title": "Validate Binary Search Tree",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BST",
    "url": "https://leetcode.com/problems/validate-binary-search-tree/"
  },
  {
    "topic": "Graphs",
    "title": "Number of Islands",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DFS/BFS",
    "url": "https://leetcode.com/problems/number-of-islands/"
  },
  {
    "topic": "Graphs",
    "title": "Surrounded Regions",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DFS/BFS",
    "url": "https://leetcode.com/problems/surrounded-regions/"
  },
  {
    "topic": "Graphs",
    "title": "Clone Graph",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Graph DFS",
    "url": "https://leetcode.com/problems/clone-graph/"
  },
  {
    "topic": "Graphs",
    "title": "Evaluate Division",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Graph DFS",
    "url": "https://leetcode.com/problems/evaluate-division/"
  },
  {
    "topic": "Graphs",
    "title": "Course Schedule",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Topological Sort",
    "url": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "topic": "Graphs",
    "title": "Course Schedule II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Topological Sort",
    "url": "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    "topic": "Graphs",
    "title": "Snakes and Ladders",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/snakes-and-ladders/"
  },
  {
    "topic": "Graphs",
    "title": "Minimum Genetic Mutation",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/minimum-genetic-mutation/"
  },
  {
    "topic": "Graphs",
    "title": "Word Ladder",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "BFS",
    "url": "https://leetcode.com/problems/word-ladder/"
  },
  {
    "topic": "Trie",
    "title": "Implement Trie (Prefix Tree)",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Trie",
    "url": "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    "topic": "Trie",
    "title": "Design Add and Search Words Data Structure",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Trie + DFS",
    "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/"
  },
  {
    "topic": "Trie",
    "title": "Word Search II",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Trie + Backtracking",
    "url": "https://leetcode.com/problems/word-search-ii/"
  },
  {
    "topic": "Backtracking",
    "title": "Letter Combinations of a Phone Number",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/"
  },
  {
    "topic": "Backtracking",
    "title": "Combinations",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/combinations/"
  },
  {
    "topic": "Backtracking",
    "title": "Permutations",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/permutations/"
  },
  {
    "topic": "Backtracking",
    "title": "Combination Sum",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/combination-sum/"
  },
  {
    "topic": "Backtracking",
    "title": "N-Queens II",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/n-queens-ii/"
  },
  {
    "topic": "Backtracking",
    "title": "Generate Parentheses",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/generate-parentheses/"
  },
  {
    "topic": "Backtracking",
    "title": "Word Search",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Backtracking",
    "url": "https://leetcode.com/problems/word-search/"
  },
  {
    "topic": "Divide & Conquer",
    "title": "Convert Sorted Array to Binary Search Tree",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Divide & Conquer",
    "url": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/"
  },
  {
    "topic": "Divide & Conquer",
    "title": "Sort List",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Divide & Conquer",
    "url": "https://leetcode.com/problems/sort-list/"
  },
  {
    "topic": "Divide & Conquer",
    "title": "Construct Quad Tree",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Divide & Conquer",
    "url": "https://leetcode.com/problems/construct-quad-tree/"
  },
  {
    "topic": "Divide & Conquer",
    "title": "Merge k Sorted Lists",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Heap / Divide & Conquer",
    "url": "https://leetcode.com/problems/merge-k-sorted-lists/"
  },
  {
    "topic": "Kadane's Algorithm",
    "title": "Maximum Subarray",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Kadane",
    "url": "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    "topic": "Kadane's Algorithm",
    "title": "Maximum Sum Circular Subarray",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Kadane",
    "url": "https://leetcode.com/problems/maximum-sum-circular-subarray/"
  },
  {
    "topic": "Heap / Priority Queue",
    "title": "Kth Largest Element in an Array",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Heap",
    "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/"
  },
  {
    "topic": "Heap / Priority Queue",
    "title": "IPO",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Heap",
    "url": "https://leetcode.com/problems/ipo/"
  },
  {
    "topic": "Heap / Priority Queue",
    "title": "Find K Pairs with Smallest Sums",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Heap",
    "url": "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/"
  },
  {
    "topic": "Heap / Priority Queue",
    "title": "Find Median from Data Stream",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Two Heaps",
    "url": "https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Add Binary",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Bit/String",
    "url": "https://leetcode.com/problems/add-binary/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Reverse Bits",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Bit Manipulation",
    "url": "https://leetcode.com/problems/reverse-bits/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Number of 1 Bits",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Bit Manipulation",
    "url": "https://leetcode.com/problems/number-of-1-bits/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Single Number",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Bit Manipulation",
    "url": "https://leetcode.com/problems/single-number/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Single Number II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Bit Manipulation",
    "url": "https://leetcode.com/problems/single-number-ii/"
  },
  {
    "topic": "Bit Manipulation",
    "title": "Bitwise AND of Numbers Range",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Bit Manipulation",
    "url": "https://leetcode.com/problems/bitwise-and-of-numbers-range/"
  },
  {
    "topic": "Math",
    "title": "Palindrome Number",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Math",
    "url": "https://leetcode.com/problems/palindrome-number/"
  },
  {
    "topic": "Math",
    "title": "Plus One",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Math",
    "url": "https://leetcode.com/problems/plus-one/"
  },
  {
    "topic": "Math",
    "title": "Factorial Trailing Zeroes",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Math",
    "url": "https://leetcode.com/problems/factorial-trailing-zeroes/"
  },
  {
    "topic": "Math",
    "title": "Sqrt(x)",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "Binary Search",
    "url": "https://leetcode.com/problems/sqrtx/"
  },
  {
    "topic": "Math",
    "title": "Pow(x, n)",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "Fast Power",
    "url": "https://leetcode.com/problems/powx-n/"
  },
  {
    "topic": "Math",
    "title": "Max Points on a Line",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "Geometry",
    "url": "https://leetcode.com/problems/max-points-on-a-line/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Climbing Stairs",
    "source": "LeetCode",
    "difficulty": "Easy",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/climbing-stairs/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "House Robber",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/house-robber/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Word Break",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/word-break/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Coin Change",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/coin-change/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Longest Increasing Subsequence",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Triangle",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/triangle/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Minimum Path Sum",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/minimum-path-sum/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Unique Paths II",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/unique-paths-ii/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Longest Palindromic Substring",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/longest-palindromic-substring/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Interleaving String",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/interleaving-string/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Edit Distance",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/edit-distance/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Best Time to Buy and Sell Stock III",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Best Time to Buy and Sell Stock IV",
    "source": "LeetCode",
    "difficulty": "Hard",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/"
  },
  {
    "topic": "Dynamic Programming",
    "title": "Maximal Square",
    "source": "LeetCode",
    "difficulty": "Medium",
    "pattern": "DP",
    "url": "https://leetcode.com/problems/maximal-square/"
  }
];

async function main() {
  console.log("Seeding DSA Race topics and questions...");

  const topicMap = new Map<string, string>();

  for (let i = 0; i < topics.length; i++) {
    const topic = await prisma.topic.upsert({
      where: { name: topics[i] },
      update: { order: i + 1 },
      create: { name: topics[i], order: i + 1 },
    });
    topicMap.set(topic.name, topic.id);
  }

  for (const question of questions) {
    const topicId = topicMap.get(question.topic);
    if (!topicId) continue;

    await prisma.question.upsert({
      where: {
        title_source: {
          title: question.title,
          source: question.source,
        },
      },
      update: {
        topicId,
        difficulty: question.difficulty,
        url: question.url,
        pattern: question.pattern,
      },
      create: {
        title: question.title,
        source: question.source,
        topicId,
        difficulty: question.difficulty,
        url: question.url,
        pattern: question.pattern,
      },
    });
  }

  console.log(`Seeded ${topics.length} topics and ${questions.length} questions.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
