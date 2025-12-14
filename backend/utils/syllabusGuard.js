const allowedTopics = [
  "data science",
  "cloud computing",
  "ai",
  "machine learning",
  "python",
  "java",
  "dsa",
  "cybersecurity",
  "web development",
];

export const isAllowed = (question) =>
  allowedTopics.some(topic =>
    question.toLowerCase().includes(topic)
  );
