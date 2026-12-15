// 1. Data stored in an array of objects
let students = [
  { id: 1, name: "sok",  age: 20, gender: "Male" },
  { id: 2, name: "maly", age: 25, gender: "Female" }
];

let editIndex = -1; // -1 = adding, otherwise = index being edited

const idInput = document.getElementById("id");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const genderInput = document.getElementById("gender");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("tableBody");

// 1. Load data from array to table
function renderTable() {
  tableBody.innerHTML = "";
  students.forEach((s, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.age}</td>
      <td>${s.gender}</td>
      <td>
        <button onclick="editStudent(${index})">✎</button>
        <button onclick="deleteStudent(${index})">🗑</button>
      </td>`;
    tableBody.appendChild(row);
  });
}

// 2 + 4. Add a new student, or update if we are in edit mode
function saveStudent() {
  const id = idInput.value.trim();
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();
  const gender = genderInput.value;

  if (!id || !name || !age || !gender) {
    alert("Please fill in all fields.");
    return;
  }

  // ID must be unique (ignore the row we are editing)
  const duplicate = students.some((s, i) => s.id === Number(id) && i !== editIndex);
  if (duplicate) {
    alert("This Student ID already exists.");
    return;
  }

  const student = { id: Number(id), name: name, age: Number(age), gender: gender };

  if (editIndex === -1) {
    students.push(student);       // Add
  } else {
    students[editIndex] = student; // Update
  }

  resetForm();
  renderTable();
}

// 3. Edit: copy the row into the form
function editStudent(index) {
  const s = students[index];
  idInput.value = s.id;
  nameInput.value = s.name;
  ageInput.value = s.age;
  genderInput.value = s.gender;

  editIndex = index;
  submitBtn.textContent = "Update Student";
  cancelBtn.style.display = "inline-block";
}

// 5. Delete
function deleteStudent(index) {
  if (confirm("Delete this student?")) {
    students.splice(index, 1);
    if (editIndex === index) resetForm();
    renderTable();
  }
}

function resetForm() {
  idInput.value = "";
  nameInput.value = "";
  ageInput.value = "";
  genderInput.value = "";
  editIndex = -1;
  submitBtn.textContent = "Add Student";
  cancelBtn.style.display = "none";
}

renderTable();
