import React from "react";

function Stats({ students }) {
  const totalStudents = students.length;
  const passedStudents = students.filter(
    (student) => student.score >= 40
  ).length;

  const averageScore =
    students.reduce((sum, student) => sum + student.score, 0) /
    totalStudents;

  return (
    <div className="stats">
      <div className="card">
        <h3>Total Students</h3>
        <p>{totalStudents}</p>
      </div>

      <div className="card">
        <h3>Passed</h3>
        <p>{passedStudents}</p>
      </div>

      <div className="card">
        <h3>Average Score</h3>
        <p>{averageScore.toFixed(1)}</p>
      </div>
    </div>
  );
}

export default Stats;
