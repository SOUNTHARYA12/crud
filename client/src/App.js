import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

const API = "http://localhost:4000";

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", email: "", department: "", phone: "", address: "", year: "" });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "", email: "", department: "", phone: "", address: "", year: "" });

  // Load Data
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }
  useEffect(() => { load(); }, []);

  // Create Student
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age) return alert("Enter name & age");
    const res = await axios.post(`${API}/`, form);
    setPeople([...people, res.data]);
    setForm({ name: "", age: "", email: "", department: "", phone: "", address: "", year: "" });
  }

  // Start Edit
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, age: p.age, email: p.email, department: p.department, phone: p.phone, address: p.address, year: p.year });
  }
  function cancelEdit() {
    setEditId(null);
  }

  // Save Edit
  async function saveEdit(id) {
    const res = await axios.put(`${API}/${id}`, editForm);
    setPeople(people.map(p => (p._id === id ? res.data : p)));
    setEditId(null);
  }

  // Delete Student
  async function remove(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));
  }

  return (
    <div className="container mt-5">
      {/* Add Student */}
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="text-center mb-4">BIT Students - Add Student</h2>
          <hr />
          <form onSubmit={addPerson}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input type="text" className="form-control" placeholder="Enter Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="col-md-6 mb-3">
                <input type="number" className="form-control" placeholder="Enter Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
              </div>
              <div className="col-md-6 mb-3">
                <input type="email" className="form-control" placeholder="Enter Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <input type="text" className="form-control" placeholder="Enter Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <input type="text" className="form-control" placeholder="Enter Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <input type="text" className="form-control" placeholder="Enter Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="col-md-6 mb-3">
                <input type="number" className="form-control" placeholder="Enter Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
              </div>
            </div>
            <button className="btn btn-primary w-100">Create</button>
          </form>
        </div>
      </div>

      {/* Student List */}
      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students List</h3>
          {people.length === 0 ? (
            <p>No Students found.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th style={{ width: '200px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td><input className="form-control" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.age} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} /></td>
                        <td><input className="form-control" value={editForm.year} onChange={(e) => setEditForm({ ...editForm, year: e.target.value })} /></td>
                        <td>
                          <button className="btn btn-success" onClick={() => saveEdit(p._id)}>Save</button>
                          <button className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                          <button className="btn btn-warning me-2" onClick={() => startEdit(p)}>Edit</button>
                          <button className="btn btn-danger" onClick={() => remove(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
