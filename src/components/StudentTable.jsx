import { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { FaSearch, FaDownload } from "react-icons/fa";

function StudentTable({ students, deleteStudent, setEditingStudent }) {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()),
  );

  const downloadExcel = () => {
    const data = filteredStudents.map((s) => ({
      Name: s.name,
      Email: s.email,
      Age: s.age,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer]);

    saveAs(blob, "students.xlsx");
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex items-center border rounded-lg px-3 py-2 w-full md:w-1/3">
          <FaSearch className="text-gray-400 mr-2" />

          <input
            type="text"
            placeholder="Search students..."
            className="outline-none w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          onClick={downloadExcel}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <FaDownload />
          Export Excel
        </button>
      </div>

      <table className="w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Age</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr
              key={student.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="p-3 font-medium">{student.name}</td>

              <td className="p-3 text-gray-600">{student.email}</td>

              <td className="p-3">{student.age}</td>

              <td className="p-3">
                <button
                  onClick={() => setEditingStudent(student)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
