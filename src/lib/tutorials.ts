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
          "Booleans represent logical values: `true` or `false`. They are the foundation of decision-making in your code.",
        code: `const isLearning = true;
const isFinished = false;

if (isLearning) {
  console.log("Keep going, you're doing great!");
}`,
      },
    ],
  },
];
