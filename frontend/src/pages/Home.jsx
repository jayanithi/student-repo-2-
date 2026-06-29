import React, { useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

const Home = () => {
  const [newStudent, setNewStudent] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleStudentAdded = (student) => {
    setNewStudent(student);
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Student Management</h1>
      <StudentForm onStudentAdded={handleStudentAdded} />
      <StudentList refresh={refresh} newStudent={newStudent} />
    </div>
  );
};

export default Home;