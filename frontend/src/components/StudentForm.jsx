import { useEffect, useState } from "react";
import API from "../services/api";

function StudentForm({
  fetchStudents,
  editingStudent,
  setEditingStudent
}) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        first_name: editingStudent.first_name,
        last_name: editingStudent.last_name,
        email: editingStudent.email,
        age: editingStudent.age
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        await API.put(
          `/students/${editingStudent.id}`,
          formData
        );

        setEditingStudent(null);

      } else {
        await API.post(
          "/students",
          formData
        );
      }

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        age: ""
      });

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="first_name"
        placeholder="First Name"
        value={formData.first_name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="last_name"
        placeholder="Last Name"
        value={formData.last_name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
      />

      <button type="submit">
        {editingStudent
          ? "Update Student"
          : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;