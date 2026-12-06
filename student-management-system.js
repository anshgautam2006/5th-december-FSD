// Student Management System using an array of objects.
let students = [
  {
    studentId: 1001,
    name: "Ava Patel",
    age: 20,
    course: "JavaScript",
    marks: 92
  },
  { 
    studentId: 1002, 
    name: "Noah Kim", 
    age: 21, 
    course: "Web Design", 
    marks: 78 
  },
  { 
    studentId: 1003, 
    name: "Mia Chen", 
    age: 19, 
    course: "Data Science", 
    marks: 86 
  },
  { 
    studentId: 1004, 
    name: "Liam Garcia", 
    age: 22, 
    course: "JavaScript", 
    marks: 73 
  },
  { 
    studentId: 1005, 
    name: "Zoe Singh", 
    age: 20, 
    course: "Web Design", 
    marks: 81 
  },
];

// 1. Display all student details.
console.log("1. All student details:");
students.forEach((student) => {
  console.log(student)
});

// 2. Display only student names.
console.log("\n2. Student names:");
students.forEach((student) => {
  console.log(student.name);
});

// 3. Find students who scored more than 80.
let highScoringStudents = students.filter((student) => {
    student.marks > 80;
});
console.log("\n3. Students who scored more than 80:", highScoringStudents);

// 4. Find a student using their ID.
let searchId = 1003;
let foundStudent = students.find((student) => student.studentId === searchId);
console.log(`\n4. Student with ID ${searchId}:`, foundStudent ?? "Not found");

// 5. Extract the name and marks using object destructuring.
if (foundStudent) {
  let { name, marks } = foundStudent;
  console.log("\n5. Extracted name and marks:", { name, marks });
}

// 6. Update a student's course to demonstrate updating an object.
let studentToUpdate = students.find((student) => student.studentId === 1002);
if (studentToUpdate) {
  studentToUpdate.course = "Full Stack Development";
  console.log("\n6. Updated student:", studentToUpdate);
}
