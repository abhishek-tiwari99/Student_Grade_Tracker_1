const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const filePath = path.join(__dirname, "../students.json");

// GET All Students
router.get("/", (req, res) => {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]");
    }

    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));
    res.json(students);
});

// ADD Student
router.post("/", (req, res) => {

    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]");
    }

    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const student = {
        id: Date.now(),
        name: req.body.name,
        marks1: req.body.marks1,
        marks2: req.body.marks2,
        marks3: req.body.marks3,
        total: req.body.total,
        average: req.body.average,
        grade: req.body.grade
    };

    students.push(student);

    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));

    res.status(201).json(student);
});

// DELETE Student
router.delete("/:id", (req, res) => {

    const students = JSON.parse(fs.readFileSync(filePath, "utf8"));

    const updatedStudents = students.filter(student => student.id != req.params.id);

    fs.writeFileSync(filePath, JSON.stringify(updatedStudents, null, 2));

    res.json({
        success: true,
        message: "Student Deleted Successfully"
    });

});

module.exports = router;