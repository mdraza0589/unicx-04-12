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
  getCategories // Import getCategories to get category_id
} from '../api';

function AddSubSubCategory() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(''); // New state for category_id
  const [parentSubCategoryId, setParentSubCategoryId] = useState('');
  const [title, setTitle] = useState(''); // New state for title
  const [description, setDescription] = useState(''); // New state for description
  const [metaDescription, setMetaDescription] = useState(''); // New state for meta_description
  const [metaKeywords, setMetaKeywords] = useState(''); // New state for meta_keywords
  const [sections, setSections] = useState([]); // New state for sections
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');
  const [subSubCategories, setSubSubCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]); // New state for categories

  const menuItems = [
    { path: '/admin', name: 'Dashboard', icon: <DashboardIcon /> },
    { path: '/admin/add-category', name: 'Add Category', icon: <CategoryIcon /> },
    { path: '/admin/add-subcategory', name: 'Add SubCategory', icon: <SubCategoryIcon /> },
    { path: '/admin/add-subsubcategory', name: 'Add SubSubCategory', icon: <SubSubCategoryIcon /> },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const fetchData = async () => {
    try {
      const [subSubCats, subCats, cats] = await Promise.all([
        getSubSubCategories(),
        getSubCategories(),
        getCategories(), // Fetch categories
      ]);
      setSubSubCategories(subSubCats);
      setSubCategories(subCats);
      setCategories(cats); // Set categories
    } catch (err) {
      setMessage('Failed to fetch data.');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddSection = () => {
    setSections([...sections, { title: '', description: '', image: '' }]);
  };

  const handleRemoveSection = (index) => {
    const newSections = sections.filter((_, i) => i !== index);
    setSections(newSections);
  };

  const handleSectionChange = (index, field, value) => {
    const newSections = [...sections];
    newSections[index][field] = value;
    setSections(newSections);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !categoryId || !parentSubCategoryId) {
      setMessage('Please fill in all required fields (Name, Category, SubCategory).');
      return;
    }

    const data = {
      category_id: parseInt(categoryId),
      subcategory_id: parseInt(parentSubCategoryId),
      name,
      title,
      description,
      meta_description: metaDescription,
      meta_keywords: metaKeywords,
      sections,
    };

    try {
      if (editId) {
        const res = await updateSubSubCategory(editId, data);
        setMessage('Sub-sub-category updated successfully!');
      } else {
        const res = await addSubSubCategory(data);
        setMessage('Sub-sub-category added successfully!');
      }

      // Clear form fields
      setName('');
      setCategoryId('');
      setParentSubCategoryId('');
      setTitle('');
      setDescription('');
      setMetaDescription('');
      setMetaKeywords('');
      setSections([]);
      setEditId(null);
      fetchData();
    } catch (err) {
      console.error("Error saving sub-sub-category:", err);
      setMessage(`Error occurred while saving: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleEdit = (item) => {
    setName(item.name);
    setCategoryId(item.category_id);
    setParentSubCategoryId(item.subcategory_id);
    setTitle(item.title || '');
    setDescription(item.description || '');
    setMetaDescription(item.meta_description || '');
    setMetaKeywords(item.meta_keywords || '');
    setSections(item.sections || []); // Ensure sections is an array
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

  // Filter subcategories based on selected category
  const filteredSubCategories = subCategories.filter(
    (sub) => sub.category_id === parseInt(categoryId)
  );

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light bg-light border-bottom px-5"
        style={{
          position: 'fixed',
          top: 0,
          left: sidebarOpen ? '250px' : '80px',
          width: sidebarOpen ? 'calc(100% - 240px)' : 'calc(100% - 80px)',
          zIndex: 1030,
          transition: 'left 0.3s ease, width 0.3s ease',
        }}
      >
        <div className="container-fluid">
          <h4 className="mb-0 fw-semibold fs-4">Sub-SubCategory Management</h4>
        </div>
      </nav>

      <div className="d-flex" style={{ paddingTop: '20px' }}>
        <Sidebar isOpen={sidebarOpen} menuItems={menuItems} toggleSidebar={toggleSidebar} />

        <div
          className="flex-grow-1"
          style={{
            marginLeft: sidebarOpen ? '250px' : '80px',
            padding: '20px',
            transition: 'margin-left 0.3s ease',
          }}
        >
          <div className="container mt-5">
            <div className="row justify-content-center">
              <div className="col-lg-10 col-xl-8">
                <h2 className="mb-4 mt-5 text-center">
                  {editId ? 'Update Sub-SubCategory' : 'Add New Sub-SubCategory'}
                </h2>

                <form onSubmit={handleSubmit} className="mb-4">
                  <div className="mb-3">
                    <label htmlFor="categorySelect" className="form-label">
                      Select Category:
                    </label>
                    <select
                      id="categorySelect"
                      className="form-select"
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="subcategorySelect" className="form-label">
                      Select SubCategory:
                    </label>
                    <select
                      id="subcategorySelect"
                      className="form-select"
                      value={parentSubCategoryId}
                      onChange={(e) => setParentSubCategoryId(e.target.value)}
                      required
                      disabled={!categoryId} // Disable if no category is selected
                    >
                      <option value="">Select SubCategory</option>
                      {filteredSubCategories.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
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
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      placeholder="Enter description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows="3"
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter meta description"
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter meta keywords (comma-separated)"
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                    />
                  </div>

                  <h4 className="mt-4">Sections</h4>
                  {sections.map((section, index) => (
                    <div key={index} className="card mb-3 p-3">
                      <div className="d-flex justify-content-end mb-2">
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveSection(index)}
                        >
                          Remove Section
                        </button>
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Section Title"
                          value={section.title}
                          onChange={(e) => handleSectionChange(index, 'title', e.target.value)}
                        />
                      </div>
                      <div className="mb-3">
                        <textarea
                          className="form-control"
                          placeholder="Section Description"
                          value={section.description}
                          onChange={(e) => handleSectionChange(index, 'description', e.target.value)}
                          rows="3"
                        ></textarea>
                      </div>
                      <div className="mb-3">
                        {/* You would typically have an image upload component here */}
                        {/* For simplicity, we'll just show the path if it exists */}
                        {section.image && (
                          <div>
                            <p>Current Image: <a href={section.image} target="_blank" rel="noopener noreferrer">{section.image}</a></p>
                          </div>
                        )}
                        <input
                          type="text" // Change to file input for actual upload
                          className="form-control"
                          placeholder="Image URL or Base64 (for demonstration)"
                          value={section.image}
                          onChange={(e) => handleSectionChange(index, 'image', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                  <button type="button" className="btn btn-secondary mb-4" onClick={handleAddSection}>
                    Add Section
                  </button>

                  <button
                    type="submit"
                    className={`btn ${editId ? 'btn-warning' : 'btn-primary'} w-100`}
                  >
                    {editId ? 'Update Sub-SubCategory' : 'Add Sub-SubCategory'}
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

                <h3 className="mt-4">Sub-SubCategory List</h3>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>SubCategory</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subSubCategories.length > 0 ? (
                        subSubCategories.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.category_name || 'N/A'}</td> {/* Display category name */}
                            <td>{item.subcategory_name || 'N/A'}</td> {/* Display subcategory name */}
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
                          <td colSpan="5" className="text-center">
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