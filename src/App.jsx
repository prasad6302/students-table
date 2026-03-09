import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Loading from "./components/Loading";
import { initialStudents } from "./data/students";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (student) => {
    setStudents(students.map((s) => (s.id === student.id ? student : s)));

    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 shadow">
        <h1 className="text-3xl font-bold text-center">
          Student Management Dashboard
        </h1>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {loading ? (
          <Loading />
        ) : (
          <>
            <StudentForm
              addStudent={addStudent}
              editingStudent={editingStudent}
              updateStudent={updateStudent}
            />

            <StudentTable
              students={students}
              deleteStudent={deleteStudent}
              setEditingStudent={setEditingStudent}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
