const students = [
  { name: 'Alice', marks: 85 },
  { name: 'Bob', marks: 92 },
  { name: 'Charlie', marks: 78 },
  { name: 'David', marks: 90 },
];

function displayStudents() {
  const listDiv = document.getElementById('studentList');
  listDiv.innerHTML = '';

  let totalMarks = 0;

  students.forEach(student => {
    const p = document.createElement('p');
    p.textContent = `Name: ${student.name}, Marks: ${student.marks}`;
    listDiv.appendChild(p);
    totalMarks += student.marks;
  });

  const average = totalMarks / students.length;
  document.getElementById(
    'average'
  ).textContent = `Average Marks: ${average.toFixed(2)}`;
}
