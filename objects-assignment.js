// 1. Create a car object.
let car = {
  brand: "Toyota",
  model: "Corolla",
  price: 24000,
};
console.log("1. Car:", car);

// 2. Add a color property to the car.
car.color = "blue";
console.log("2. Car with color:", car);

// 3. Create an employee object with a nested address.
let employee = {
  name: "Jordan Lee",
  address: {
    street: "42 Oak Street",
    city: "Austin",
    state: "Texas",
  },
};
console.log("3. Employee:", employee);

// 4. Access the employee's city and state.
console.log("4. Employee city:", employee.address.city);
console.log("   Employee state:", employee.address.state);

// 5. Create an array containing five student objects.
let students = [
  { 
    name: "Ava", 
    marks: 92
  },
  {
    name: "Noah", 
    marks: 78 
  },
  { 
    name: "Mia", 
    marks: 85 },
  {
    name: "Liam", 
    marks: 73 },
  { 
    name: "Zoe",
    marks: 88 
  },
];
console.log("5. Students:", students);

// 6. Print all student names using forEach().
console.log("6. Student names:");
students.forEach((student) => {
  console.log(student.name);
});

// 7. Find students whose marks are greater than 80.
let highScoringStudents = students.filter((student) => student.marks > 80);
console.log("7. Students with marks greater than 80:", highScoringStudents);

// 8. Safely access a property that employee does not have.
let departmentName = employee.department?.name;
console.log("8. Employee department:", departmentName);

// 9. Extract name and age from an object using object destructuring.
let person = { name: "Sam", age: 29, occupation: "Designer" };
let { name, age } = person;
console.log("9. Extracted name and age:", name, age);

// 10. Extract the first two values from an array using array destructuring.
let colors = ["red", "green", "blue"];
let [firstColor, secondColor] = colors;
console.log("10. First two colors:", firstColor, secondColor);
