import React, { useState } from "react";
import api from "../api/axios";

const StudentForm = ({ onStudentAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    course: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/students", formData);
      onStudentAdded(response.data);
      setFormData({ name: "", age: "", course: "" });
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="age"
        placeholder="Enter age"
        value={formData.age}
        onChange={handleChange}
      />
      <input
        type="text"
        name="course"
        placeholder="Enter course"
        value={formData.course}
        onChange={handleChange}
      />
      <button type="submit">Add Student</button>
    </form>
  );
};

export default StudentForm;