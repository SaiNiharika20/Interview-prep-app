export const questionDetails = {
  "two-sum": {
    difficulty: "Easy",
    pattern: "HashMap",
    logic:
      "Store visited numbers in a HashMap and check if target - current exists.",
    time: "O(n)",
    space: "O(n)",
  },

  "contains-duplicate": {
    difficulty: "Easy",
    pattern: "HashSet",
    logic:
      "Store numbers in HashSet and check whether the element already exists.",
    time: "O(n)",
    space: "O(n)",
  },

  "valid-anagram": {
    difficulty: "Easy",
    pattern: "Frequency Count",
    logic:
      "Count frequencies of characters and compare both strings.",
    time: "O(n)",
    space: "O(1)",
  },

  "happy-number": {
    difficulty: "Easy",
    pattern: "HashSet",
    logic:
      "Keep calculating square of digits and use HashSet to detect cycles.",
    time: "O(log n)",
    space: "O(log n)",
  },
};