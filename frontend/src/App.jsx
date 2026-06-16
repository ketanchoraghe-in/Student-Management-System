import { useEffect, useState } from "react";
import API from "./services/api";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingStudent, setEditingStudent] =
  useState(null);

  const fetchStudents = async (currentPage = 1) => {
    try {
      const response = await API.get(
        `/students?page=${currentPage}&limit=2`
      );

      setStudents(response.data.data);
      setTotalPages(response.data.totalPages);
      setPage(currentPage);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm
  fetchStudents={fetchStudents}
  editingStudent={editingStudent}
  setEditingStudent={setEditingStudent}
/>

      <StudentList
  students={students}
  fetchStudents={fetchStudents}
  setEditingStudent={setEditingStudent}
/>

      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => fetchStudents(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => fetchStudents(page + 1)}
        >
          Next
        </button>
      </div>

    </div>
  );
}

export default App;