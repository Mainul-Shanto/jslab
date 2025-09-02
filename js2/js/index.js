let students = [
  { id: 1, name: 'Ali', section: 'A', year: 1 },
  { id: 2, name: 'Sara', section: 'B', year: 2 },
  { id: 3, name: 'Ahmed', section: 'A', year: 3 },
];

// Function to display student list
function displayStudents() {
  document.getElementById('studentList').innerText = JSON.stringify(
    students,
    null,
    2
  );
}

// Show initial list
displayStudents();

// Remove the first student
students.shift();

// Add a new student
students.push({ id: 4, name: 'Hina', section: 'C', year: 1 });

// Show updated list
displayStudents();
