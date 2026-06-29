const API_URL = "http://localhost:5000/api/students";

// Get all students
async function getStudents() {
    const response = await fetch(API_URL);
    return await response.json();
}

// Add student
async function addStudent(student) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    return await response.json();
}

// Delete student
async function deleteStudent(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    return await response.json();
}