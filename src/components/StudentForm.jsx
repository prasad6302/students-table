import { useState, useEffect } from "react";
import { FaUserPlus } from "react-icons/fa";

function StudentForm({ addStudent, editingStudent, updateStudent }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.age) {
      alert("All fields required");
      return;
    }

    if (!validateEmail(form.email)) {
      alert("Invalid email");
      return;
    }

    if (editingStudent) {
      updateStudent(form);
    } else {
      addStudent(form);
    }

    setForm({
      name: "",
      email: "",
      age: "",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <FaUserPlus />
        {editingStudent ? "Edit Student" : "Add New Student"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-3 gap-4">
          <input
            name="name"
            placeholder="Student Name"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            value={form.age}
            onChange={handleChange}
          />
        </div>

        <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
