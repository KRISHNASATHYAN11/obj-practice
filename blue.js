const students = [
  { id: 1, name: "Asha", grade: "A", marks: 92 },
  { id: 2, name: "Ravi", grade: "B", marks: 76 },
  { id: 3, name: "Meera", grade: "A", marks: 88 },
  { id: 4, name: "Kiran", grade: "C", marks: 65 },
  { id: 5, name: "Anu", grade: "B", marks: 81 },
];

// 1. Print all student names

students.forEach((eachStudent) => console.log(eachStudent.name));
console.log("-----------------------------");

// 2. Print details of students who got grade 'A'
let Astudent = students.filter((eachStudent) => eachStudent["grade"] == "A");
console.log(Astudent);
console.log("------------------------");

// 3. Print names of students with marks > 80

students
  .filter((student) => student.marks > 80)
  .forEach((student) => console.log(student.name));
console.log("--------------------------------");

// 4. Sort students based on marks (ascending)

let ascendingMark = students.sort((a, b) => a["marks"] - b["marks"]);
console.log(ascendingMark);
console.log("-------------------------");

// 5. Print student with highest marks
let highestMark = students.reduce((acc, curr) => (acc > curr ? acc : curr));
console.log(highestMark);
console.log("--------------------------");
// 6. Print student with lowest marks
let lowestMark = students.reduce((acc, curr) => (acc < curr ? curr: acc));
console.log(lowestMark);
console.log("--------------------------------");
