import React, { useState, useEffect } from 'react';
import Sidebar from '../layouts/sidebar';
import {
  FaBars,
  FaTimes,
  FaTh as DashboardIcon,
  FaLayerGroup as CategoryIcon,
  FaTags as SubCategoryIcon,
  FaBoxes as SubSubCategoryIcon,
} from 'react-icons/fa';
import {
  getSubSubCategories,
  addSubSubCategory,
  updateSubSubCategory,
  deleteSubSubCategory,
  getSubCategories,
} from '../api';

function AddSubSubCategory() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [name, setName] = useState('');
  const [parentSubCategoryId, setParentSubCategoryId] = useState('');
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const [subSubCategories, setSubSubCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const menuItems = [
    { path: '/admin', name: 'Dashboard', icon: <DashboardIcon /> },
    { path: '/admin/add-category', name: 'Add Category', icon: <CategoryIcon /> },
    { path: '/admin/add-subcategory', name: 'Add SubCategory', icon: <SubCategoryIcon /> },
    { path: '/admin/add-subsubcategory', name: 'Add SubSubCategory', icon: <SubSubCategoryIcon /> },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const fetchData = async () => {
    try {
      const [subSubCats, subCats] = await Promise.all([
        getSubSubCategories(),
        getSubCategories(),
      ]);
      setSubSubCategories(subSubCats);
      setSubCategories(subCats);
    } catch (err) {
      setMessage('Failed to fetch data.');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !parentSubCategoryId) {
      setMessage('Please fill in all fields.');
      return;
    }

    try {
      if (editId) {
        const res = await updateSubSubCategory(editId, name, parentSubCategoryId);
        setMessage(res.message);
      } else {
        const res = await addSubSubCategory(name, parentSubCategoryId);
        setMessage(res.message);
      }

      setName('');
      setParentSubCategoryId('');
      setEditId(null);
      fetchData();
    } catch (err) {
      setMessage('Error occurred while saving.');
    }
  };

  const handleEdit = (item) => {
    setName(item.name);
    setParentSubCategoryId(item.parentSubCategoryId);
    setEditId(item.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this SubSubCategory?')) return;

    try {
      const res = await deleteSubSubCategory(id);
      setMessage(res.message);
      fetchData();
    } catch (err) {
      setMessage('Failed to delete sub-sub-category.');
    }
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light bg-light border-bottom px-5"
        style={{
          position: 'fixed',
          top: 0,
          left: sidebarOpen ? '250px' : '80px', // Adjust to your sidebar width
          width: sidebarOpen ? 'calc(100% - 240px)' : 'calc(100% - 80px)', // Width adjustment based on sidebar
          zIndex: 1030, // Higher than sidebar or other elements
          transition: 'left 0.3s ease, width 0.3s ease',
        }}
      >
        <div className="container-fluid">
          <h4 className="mb-0 fw-semibold fs-4">Sub Category Management</h4>
        </div>
      </nav>

      <div className="d-flex" style={{ paddingTop: '20px' }}>
        <Sidebar isOpen={sidebarOpen} menuItems={menuItems} toggleSidebar={toggleSidebar} />

        <div
          className="flex-grow-1"
          style={{
            marginLeft: sidebarOpen ? '250px' : '80px', // Adjusting the margin to allow space for sidebar
            padding: '20px',
            transition: 'margin-left 0.3s ease',
          }}
        >
          <div className="container mt-5">
            <div className="row justify-content-center">
              <div className="col-lg-10 col-xl-8">
                <h2 className="mb-4 mt-5 text-center">
                  {editId ? 'Update SubSubCategory' : 'Add New SubSubCategory'}
                </h2>

                <form onSubmit={handleSubmit} className="mb-4">
                  <div className="mb-3">

<h1>
                    dbasidbhisasyuagjabc

</h1>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter sub-sub-category name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <select
                      className="form-select"
                      value={parentSubCategoryId}
                      onChange={(e) => setParentSubCategoryId(e.target.value)}
                      required
                    >
                      <option value="">Select SubCategory</option>
                      {subCategories.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className={`btn ${editId ? 'btn-warning' : 'btn-primary'} w-100`}
                  >
                    {editId ? 'Update SubSubCategory' : 'Add SubSubCategory'}
                  </button>
                </form>

                {message && (
                  <div
                    className={`alert ${
                      message.toLowerCase().includes('success')
                        ? 'alert-success'
                        : 'alert-danger'
                    }`}
                  >
                    {message}
                  </div>
                )}

                <h3 className="mt-4">SubSubCategory List</h3>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Parent SubCategory</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subSubCategories.length > 0 ? (
                        subSubCategories.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>
                              {
                                subCategories.find(
                                  (sub) => sub.id === item.parentSubCategoryId
                                )?.name || 'N/A'
                              }
                            </td>
                            <td>
                              <button
                                onClick={() => handleEdit(item)}
                                className="btn btn-warning btn-sm me-2"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="btn btn-danger btn-sm"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center">
                            No sub-sub-categories found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddSubSubCategory;
