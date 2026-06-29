import React, { useEffect, useState } from "react";
import api from "../api/axios";

const StudentList = ({ refresh, newStudent }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, [refresh]);

  useEffect(() => {
    if (newStudent) {
      setStudents((prev) => [...prev, newStudent]);
    }
  }, [newStudent]);

  const fetchStudents = async () => {
    try {
      const response = await api.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} - {student.age} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;