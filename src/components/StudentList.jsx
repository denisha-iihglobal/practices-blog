import { useState } from "react";

const StudentList = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: ""
  });
  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.gender) {
      alert("All fields are required");
      return;
    }

    if (editId) {
      // UPDATE
      setEmployees(prev =>
        prev.map(emp =>
          emp.id === editId ? { ...emp, ...form } : emp
        )
      );
      setEditId(null);
    } else {
      // CREATE
      setEmployees(prev => [
        ...prev,
        { id: Date.now(), ...form }
      ]);
    }

    setForm({ name: "", email: "", gender: "" });
  };

  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      gender: emp.gender
    });
    setEditId(emp.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    }
  };

  // 🔍 Search + Filter + Sort logic
  const filteredEmployees = employees
    .filter(emp =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase())
    )
    .filter(emp =>
      genderFilter === "all" ? true : emp.gender === genderFilter
    )
    .sort((a, b) => {
      if (!sortOrder) return 0;
      return sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });

  return (
    <div>
      <h2>Employee CRUD</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      {/* CONTROLS */}
      <input
        placeholder="Search name or email"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setGenderFilter(e.target.value)}>
        <option value="all">All Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <button onClick={() => setSortOrder("asc")}>Name A–Z</button>
      <button onClick={() => setSortOrder("desc")}>Name Z–A</button>

      {/* LIST */}
      <ul>
        {filteredEmployees.map(emp => (
          <li key={emp.id}>
            {emp.name} - {emp.email} ({emp.gender})
            <button onClick={() => handleEdit(emp)}>Edit</button>
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
