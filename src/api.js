import axios from 'axios';

const api = axios.create({
  baseURL: 'http://147.93.27.39:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

//new api.js file

// Categories API
export const getCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.error('API Error fetching categories:', error);
    throw error;
  }
};


export const addCategory = async (name) => {
  try {
    const response = await api.post('/add-category', { name });
    return response.data;
  } catch (error) {
    console.error('API Error adding category:', error.response || error);
    throw error;
  }
};

export const updateCategory = async (id, name) => {
  try {
    const response = await api.put(`/update-category/${id}`, { name });
    return response.data;
  } catch (err) {
    console.error('Update Error:', err.response?.data || err);
    throw err;
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/delete-category/${id}`);
    return response.data;
  } catch (err) {
    console.error('Delete Error:', err.response?.data || err);
    throw err;
  }
};

// Subcategories API
export const addSubCategory = async (data) => {
  try {
    const response = await api.post('/add-subcategory', data);
    return response.data;
  } catch (error) {
    console.error('API Error adding subcategory:', error.response || error);
    throw error;
  }
};

export const getSubCategories = async () => {
  try {
    const response = await api.get('/subcategories');
    return response.data;
  } catch (error) {
    console.error('API Error fetching subcategories:', error);
    throw error;
  }
};

export const updateSubCategory = async (id, data) => {
  try {
    const response = await api.put(`/update-subcategory/${id}`, data);
    return response.data;
  } catch (error) {
    console.error('API Error updating subcategory:', error.response || error);
    throw error;
  }
};

export const deleteSubCategory = async (id) => {
  try {
    const response = await api.delete(`/delete-subcategory/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error deleting subcategory:', error.response || error);
    throw error;
  }
};

// Users API
export const getUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data;
  } catch (error) {
    console.error('API Error fetching users:', error);
    throw error;
  }
};

// Add these to your existing api.js file

// Sub-Sub-Categories API
export const getSubSubCategories = async () => {
    try {
      const response = await api.get('/subsubcategories');
      return response.data;
    } catch (error) {
      console.error('API Error fetching sub-sub-categories:', error);
      throw error;
    }
  };
  
  export const addSubSubCategory = async (data) => {
    try {
      const response = await api.post('/add-subsubcategory', data);
      return response.data;
    } catch (error) {
      console.error('API Error adding sub-sub-category:', error.response || error);
      throw error;
    }
  };
  
  export const updateSubSubCategory = async (id, data) => {
    try {
      const response = await api.put(`/update-subsubcategory/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('API Error updating sub-sub-category:', error.response || error);
      throw error;
    }
  };
  
  export const deleteSubSubCategory = async (id) => {
    try {
      const response = await api.delete(`/delete-subsubcategory/${id}`);
      return response.data;
    } catch (error) {
      console.error('API Error deleting sub-sub-category:', error.response || error);
      throw error;
    }
  };


// api.js
export const getSubSubCategoryById = async (id) => {
  try {
    const response = await api.get(`/subsubcategories/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error fetching sub-sub-category by ID:', error);
    throw error;
  }
};

export const searchItems = async (query) => {
  try {
    const response = await api.get('/api/search', {
      params: { query }
    });
    return response.data;
  } catch (error) {
    console.error('API Error searching items:', error);
    throw error;
  }
};

export const getSubSubCategory = async (id) => {
  try {
    const response = await axios.get(`/subsubcategories/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loginUser= async (email, password) => {
  try {
    const response = await api.post('/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('API Error logging in:', error);
    throw error;
  }
};


export default api;
