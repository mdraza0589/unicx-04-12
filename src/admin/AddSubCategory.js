import React, { useState, useEffect } from 'react';
import {
  getCategories,
  getSubCategories,
  addSubCategory,
  updateSubCategory,
  deleteSubCategory
} from '../api';

function AddSubCategory() {
  const [categoryId, setCategoryId] = useState('');
  const [subName, setSubName] = useState('');
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchCategories();
    fetchSubCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      setMessage('Failed to fetch categories.');
      console.error(error);
    }
  };

  const fetchSubCategories = async () => {
    try {
      const data = await getSubCategories();
      setSubCategories(data);
    } catch (error) {
      setMessage('Failed to fetch subcategories.');
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryId || !subName.trim()) {
      setMessage('Please select a category and enter subcategory name.');
      return;
    }

    try {
      let res;
      if (editId) {
        res = await updateSubCategory(editId, { category_id: categoryId, name: subName });
        setMessage(res.message);
      } else {
        res = await addSubCategory({ category_id: categoryId, name: subName });
        setMessage(res.message);
      }

      setCategoryId('');
      setSubName('');
      setEditId(null);
      await fetchSubCategories();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error occurred while saving.');
      console.error(error);
    }
  };

  const handleEdit = (sub) => {
    setCategoryId(sub.category_id);
    setSubName(sub.name);
    setEditId(sub.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subcategory?')) return;

    try {
      const res = await deleteSubCategory(id);
      setMessage(res.message);
      await fetchSubCategories();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to delete subcategory.');
      console.error(error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: 'auto' }}>
      <h2>{editId ? 'Update Subcategory' : 'Add New Subcategory'}</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter subcategory name"
          value={subName}
          onChange={(e) => setSubName(e.target.value)}
          style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
          required
        />

        <button
          type="submit"
          style={{
            padding: '10px',
            width: '100%',
            backgroundColor: editId ? '#ffc107' : '#28a745',
            color: '#fff',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          {editId ? 'Update Subcategory' : 'Add Subcategory'}
        </button>
      </form>

      {message && <p style={{ marginTop: '10px', color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}

      <h3 style={{ marginTop: '30px' }}>Subcategory List</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Category</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Subcategory</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subCategories.length > 0 ? (
            subCategories.map((sub) => (
              <tr key={sub.id}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{sub.id}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{sub.category_name}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{sub.name}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                  <button
                    onClick={() => handleEdit(sub)}
                    style={{ marginRight: '10px', backgroundColor: '#ffc107', border: 'none', padding: '5px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(sub.id)}
                    style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '5px' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ padding: '8px', textAlign: 'center' }}>No subcategories found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AddSubCategory;