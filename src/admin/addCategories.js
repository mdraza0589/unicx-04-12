import React, { useState, useEffect } from 'react';
import Sidebar from '../layouts/sidebar';
import { addCategory, getCategories, updateCategory, deleteCategory } from '../api';

function AddCategories() {
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true); // or false as default

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      setMessage('Failed to fetch categories');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setMessage('Please enter a category name.');
      return;
    }

    try {
      if (editId) {
        const res = await updateCategory(editId, name);
        setMessage(res.message);
      } else {
        const res = await addCategory(name);
        setMessage(res.message);
      }

      setName('');
      setEditId(null);
      fetchCategories();
    } catch (err) {
      setMessage('Error occurred while saving.');
    }
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setEditId(cat.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      const res = await deleteCategory(id);
      setMessage(res.message);
      fetchCategories();
    } catch (err) {
      setMessage('Failed to delete category.');
    }
  };

  return (
    <div className="container-fluid py-4 px-4 mx-auto mt-4">
      <nav
        className="navbar navbar-expand-lg navbar-light bg-light border-bottom px-5"
        style={{
          position: 'fixed',
          top: 0,
          left: sidebarOpen ? '250px' : '80px', // Adjust to your sidebar width
          width: sidebarOpen ? 'calc(100% - 240px)' : 'calc(100% - 80px)',
          zIndex: 1030, // higher than sidebar or other elements
          transition: 'left 0.3s ease, width 0.3s ease',
        }}
      >
        <div className="container-fluid">
          <h4 className="mb-0 fw-semibold fs-4">Category Management</h4>
        </div>
      </nav>

      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10" style={{ padding: '80px', width: '80%', margin: 'auto' }}>
          <h2>{editId ? 'Update Category' : 'Add New Category'}</h2>

          <form onSubmit={handleSubmit} className="card p-4 mb-4">
            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
            />
            <button
              type="submit"
              style={{
                padding: '10px',
                width: '100%',
                backgroundColor: editId ? '#ffc107' : '#007bff',
                color: '#fff',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {editId ? 'Update Category' : 'Add Category'}
            </button>
          </form>

          {message && <p style={{ marginTop: '10px' }}>{message}</p>}

          <h3 style={{ marginTop: '30px' }}>Category List</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Name</th>
                <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <tr key={cat.id}>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{cat.id}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{cat.name}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <button
                        onClick={() => handleEdit(cat)}
                        style={{ marginRight: '10px', backgroundColor: '#ffc107', border: 'none', padding: '5px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '5px' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ padding: '8px', textAlign: 'center' }}>No categories found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AddCategories;
