const pool = require("../config/db");

const createStudent = async (req, res) => {
  try {
    const { first_name, last_name, email, age } = req.body;

    const result = await pool.query(
      `INSERT INTO students(first_name,last_name,email,age)
       VALUES($1,$2,$3,$4)
       RETURNING *`,
      [first_name, last_name, email, age]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error creating student"
    });
  }
};

const getStudents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const offset = (page - 1) * limit;

    const students = await pool.query(
      `SELECT * FROM students
       ORDER BY id
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    const totalResult = await pool.query(
      "SELECT COUNT(*) FROM students"
    );

    const totalRecords = parseInt(
      totalResult.rows[0].count
    );

    res.status(200).json({
      data: students.rows,
      totalRecords,
      currentPage: page,
      totalPages: Math.ceil(
        totalRecords / limit
      )
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching students"
    });
  }
};
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM students WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error fetching student"
    });
  }
};
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, age } = req.body;

    const result = await pool.query(
      `UPDATE students
       SET first_name = $1,
           last_name = $2,
           email = $3,
           age = $4
       WHERE id = $5
       RETURNING *`,
      [first_name, last_name, email, age, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error updating student"
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error deleting student"
    });
  }
};
const addMarks = async (req, res) => {
  try {
    const { id } = req.params;
    const { subject, marks } = req.body;

    const result = await pool.query(
      `INSERT INTO marks(student_id, subject, marks)
       VALUES($1, $2, $3)
       RETURNING *`,
      [id, subject, marks]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error adding marks"
    });
  }
};
module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  addMarks
};