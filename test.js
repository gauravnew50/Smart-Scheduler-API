const scheduler = require('./scheduler');

// Test data from the requirements
const testTasks = [
  {
    "title": "Design API",
    "estimatedHours": 5,
    "dueDate": "2025-10-25",
    "dependencies": []
  },
  {
    "title": "Implement Backend",
    "estimatedHours": 12,
    "dueDate": "2025-10-28",
    "dependencies": ["Design API"]
  },
  {
    "title": "Build Frontend",
    "estimatedHours": 10,
    "dueDate": "2025-10-30",
    "dependencies": ["Design API"]
  },
  {
    "title": "End-to-End Test",
    "estimatedHours": 8,
    "dueDate": "2025-10-31",
    "dependencies": ["Implement Backend", "Build Frontend"]
  }
];

// Test the scheduler algorithm
console.log("Testing scheduler algorithm with sample data:");
const result = scheduler.getOptimalSchedule(testTasks);
console.log("Recommended Order:", result);

// Expected output: ["Design API", "Implement Backend", "Build Frontend", "End-to-End Test"]
console.log("Test passed:", JSON.stringify(result) === JSON.stringify([
  "Design API",
  "Implement Backend",
  "Build Frontend",
  "End-to-End Test"
]));