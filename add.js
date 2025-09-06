const employees = [
  { eid: 201, name: "Arun", department: "HR", salary: 30000 },
  { eid: 202, name: "Divya", department: "IT", salary: 50000 },
  { eid: 203, name: "Mohan", department: "Finance", salary: 45000 },
  { eid: 204, name: "Priya", department: "IT", salary: 60000 },
];

// 1. Print employee names only

employees.forEach((eachEmployee) => console.log(eachEmployee.name));
console.log("----------------------------");

// 2. Print details of employees from IT department
itDepartment = employees.filter(
  (eachEmployee) => eachEmployee["department"] == "IT"
);
console.log(itDepartment);
console.log("-----------------------");
// 3. Print highest paid employee details

higestPaidEmployee = employees.reduce((acc, curr) =>
  acc["salary"] > curr["salary"] ? acc : curr
);
console.log(higestPaidEmployee);

console.log("------------------");

// 4. Print lowest salary
lowestPaidEmployee = employees.reduce((acc, curr) =>
  acc["salary"] < curr["salary"] ? acc : curr
);
console.log(lowestPaidEmployee);

console.log("------------------");

// 5. Sort employees based on salary

sortedSalary = employees.sort((a, b) => a["salary"] - b["salary"]);
console.log(sortedSalary);
console.log("----------------------");
