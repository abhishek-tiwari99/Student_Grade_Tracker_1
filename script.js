const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");

const API = "http://localhost:5000/api/students";

let students = [];

// Load Students
async function loadStudents() {
    const res = await fetch(API);
    students = await res.json();
    displayStudents(students);
}

loadStudents();

// Add Student
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const marks1 = Number(document.getElementById("marks1").value);
    const marks2 = Number(document.getElementById("marks2").value);
    const marks3 = Number(document.getElementById("marks3").value);

    const total = marks1 + marks2 + marks3;
    const average = (total / 3).toFixed(2);

    let grade = "F";

    if (average >= 90) grade = "A+";
    else if (average >= 80) grade = "A";
    else if (average >= 70) grade = "B";
    else if (average >= 60) grade = "C";
    else if (average >= 50) grade = "D";

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            marks1,
            marks2,
            marks3,
            total,
            average,
            grade
        })
    });

    form.reset();
    loadStudents();
});

// Display Students
function displayStudents(list) {

    table.innerHTML = "";

    list.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.total}</td>
            <td>${student.average}</td>
            <td>${student.grade}</td>
            <td>
                <button class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

// Delete Student
async function deleteStudent(id) {

    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadStudents();

}

// Search
search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(value)
    );

    displayStudents(filtered);

});