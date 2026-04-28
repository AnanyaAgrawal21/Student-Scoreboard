import React, { useState } from "react";
import Header from "./components/Header";
import AddStudentForm from "./components/AddStudentForm";
import Stats from "./components/Stats";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 78 },
    { id: 2, name: "Riya", score: 45 },
    { id: 3, name: "Karan", score: 90 },
    { id: 4, name: "Neha", score: 32 }
  ]);

  const addStudent = (name, score) => {
    const newStudent = {
      id: students.length + 1,
      name: name,
      score: Number(score)
    };

    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, score: Number(newScore) }
        : student
    );

    setStudents(updatedStudents);
  };

  return (
    <div className="app">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <Stats students={students} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}

export default App;
