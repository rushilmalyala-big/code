export type TutorialStep = {
  title: string;
  content: string;
  code: string;
};

export type Tutorial = {
  slug: string;
  title:string;
  description: string;
  language: string;
  steps: TutorialStep[];
};

export const tutorials: Tutorial[] = [
  {
    slug: "javascript-basics",
    title: "JavaScript Basics: Variables and Data Types",
    description:
      "An interactive introduction to variables and data types in JavaScript. Perfect for beginners!",
    language: "javascript",
    steps: [
      {
        title: "Declaring Variables with `let`",
        content:
          "In modern JavaScript, we use the `let` keyword to declare variables that can be reassigned. Think of a variable as a labeled box where you can store information.",
        code: `let message = "Hello, CodeSage!";
console.log(message); // Output: Hello, CodeSage!

message = "Learning is fun!";
console.log(message); // Output: Learning is fun!`,
      },
      {
        title: "Declaring Constants with `const`",
        content:
          "When you have a value that shouldn't change, use `const`. This makes your code more predictable and prevents accidental changes to important values.",
        code: `const platformName = "CodeSage";
console.log("Welcome to " + platformName);

// Try uncommenting the line below. It will cause an error!
// platformName = "Another Platform";`,
      },
      {
        title: "Common Data Types: Strings",
        content:
          "Strings are used to store text. You can create them using single quotes, double quotes, or backticks. Backticks allow for embedding variables directly into the string, which is very useful.",
        code: `const greeting = "Hello";
const subject = 'World';
const fullGreeting = \`\${greeting}, \${subject}!\`; // Template literal
console.log(fullGreeting); // Output: Hello, World!`,
      },
      {
        title: "Common Data Types: Numbers",
        content:
          "JavaScript has one main type for numbers, which can be integers or decimals. You can perform all standard mathematical operations.",
        code: `const students = 25;
const price = 99.99;
const total = students * price;

console.log("Total cost: $" + total);`,
      },
      {
        title: "Common Data Types: Booleans",
        content:
          "Booleans represent logical values: \`true\` or \`false\`. They are the foundation of decision-making in your code.",
        code: `const isLearning = true;
const isFinished = false;

if (isLearning) {
  console.log("Keep going, you're doing great!");
}`,
      },
    ],
  },
  {
    slug: "python-data-science-intro",
    title: "Python for Data Science: NumPy & Pandas",
    description: "Explore the fundamental libraries for data science in Python: NumPy for numerical data and Pandas for data manipulation.",
    language: "python",
    steps: [
      {
        title: "Introduction to NumPy Arrays",
        content: "NumPy is the cornerstone of numerical computing in Python. It provides a powerful N-dimensional array object. Let's create a simple array.",
        code: `import numpy as np

# Create a 1D array from a list
a = np.array([1, 2, 3, 4, 5])
print(f"My first NumPy array: {a}")

# Perform a vectorized operation
b = a * 2
print(f"Array multiplied by 2: {b}")`
      },
      {
        title: "NumPy Array Operations",
        content: "NumPy allows for efficient, vectorized operations. This means you can apply an operation to an entire array at once, which is much faster than using a loop.",
        code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

# Get the mean
mean_val = np.mean(data)
print(f"Mean of the data: {mean_val}")

# Get the standard deviation
std_val = np.std(data)
print(f"Standard deviation: {std_val}")`
      },
      {
        title: "Introducing Pandas Series",
        content: "Pandas is built on top of NumPy and is perfect for data analysis. The primary data structure is the DataFrame, but let's start with a Series, which is like a single column of a DataFrame.",
        code: `import pandas as pd

# Create a Series from a list
s = pd.Series([99, 85, 92, 78], index=['Math', 'Science', 'History', 'English'])
print("Student Scores:")
print(s)`
      },
      {
        title: "Creating a Pandas DataFrame",
        content: "A DataFrame is a 2D labeled data structure with columns of potentially different types, like a spreadsheet or SQL table. It's the most commonly used Pandas object.",
        code: `import pandas as pd

data = {'Name': ['Alice', 'Bob', 'Charlie'],
        'Age': [25, 30, 28],
        'City': ['New York', 'Paris', 'London']}

df = pd.DataFrame(data)
print("Employee Data:")
print(df)`
      },
      {
        title: "Basic DataFrame Operations",
        content: "You can easily select columns, filter rows, and get descriptive statistics from a DataFrame.",
        code: `import pandas as pd

data = {'Name': ['Alice', 'Bob', 'Charlie'],
        'Age': [25, 30, 28],
        'City': ['New York', 'Paris', 'London']}
df = pd.DataFrame(data)

# Select a single column
ages = df['Age']
print("Ages:")
print(ages)

# Filter rows based on a condition
print("\\nPeople older than 27:")
print(df[df['Age'] > 27])`
      }
    ]
  }
];
