import API from "../services/api";

function StudentList({
  students,
  fetchStudents,
  setEditingStudent
}) {

  const handleDelete = async (id) => {
    try {
      await API.delete(`/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Students</h2>

      {students.map((student) => (
        <div
          key={student.id}
          className="student-card"
        >
          <h3>
            {student.first_name}
            {" "}
            {student.last_name}
          </h3>

          <p>{student.email}</p>

          <p>
            Age: {student.age}
          </p>

          <button
            onClick={() =>
              setEditingStudent(student)
            }
          >
            Edit
          </button>

          <button
            onClick={() =>
              handleDelete(student.id)
            }
          >
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default StudentList;