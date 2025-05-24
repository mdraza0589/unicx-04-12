const fetch = require('node-fetch');
const path = require('path');
const fs = require('fs');
const fileUpload = require('express-fileupload');


module.exports = (app, db) => {
  const sectionsDir = path.join(__dirname, '..', 'public', 'uploads', 'sections');
  
  if (!fs.existsSync(sectionsDir)) {
    fs.mkdirSync(sectionsDir, { recursive: true });
  }

  app.use(fileUpload({
    createParentPath: true,
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
  }));

  app.post('/add-category', (req, res) => {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }
    const sql = 'INSERT INTO category (name) VALUES (?)';
    db.query(sql, [name], (err, result) => {
      if (err) {
        console.error("Error inserting category:", err);
        return res.status(500).json({ message: 'Error inserting category' });
      }
      res.status(200).json({ message: 'Category added successfully', id: result.insertId });
    });
  });

  app.get('/categories', (req, res) => {
    const sql = 'SELECT * FROM category ORDER BY created_at DESC';
    db.query(sql, (err, results) => {
      if (err) {
        console.error("Error fetching categories:", err);
        return res.status(500).json({ message: 'Error retrieving categories' });
      }
      res.status(200).json(results);
    });
  });

  app.put("/update-category/:id", (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const query = "UPDATE category SET name = ? WHERE id = ?";
    db.query(query, [name, id], (err) => {
      if (err) return res.status(500).json({ message: "Error updating category" });
      res.json({ message: "Category updated successfully" });
    });
  });

  app.delete("/delete-category/:id", (req, res) => {
    const { id } = req.params;
    const query = "DELETE FROM category WHERE id = ?";
    db.query(query, [id], (err) => {
      if (err) return res.status(500).json({ message: "Error deleting category" });
      res.json({ message: "Category deleted successfully" });
    });
  });

  app.post('/add-subcategory', (req, res) => {
    const { category_id, name } = req.body;
    if (!category_id || !name) {
      return res.status(400).json({ message: 'Category ID and Subcategory name are required' });
    }
    const sql = 'INSERT INTO subcategories (category_id, name) VALUES (?, ?)';
    db.query(sql, [category_id, name], (err, result) => {
      if (err) {
        console.error('Error inserting subcategory:', err);
        return res.status(500).json({ message: 'Error inserting subcategory' });
      }
      res.status(200).json({ message: 'Subcategory added successfully', id: result.insertId });
    });
  });

  app.get('/subcategories', (req, res) => {
    const { category_id } = req.query;
    let sql, params = [];

    if (category_id) {
      sql = `
        SELECT s.id, s.name, s.category_id, c.name as category_name 
        FROM subcategories s
        JOIN category c ON s.category_id = c.id
        WHERE s.category_id = ?
        ORDER BY s.created_at DESC
      `;
      params = [category_id];
    } else {
      sql = `
        SELECT s.id, s.name, s.category_id, c.name as category_name 
        FROM subcategories s
        JOIN category c ON s.category_id = c.id
        ORDER BY s.created_at DESC
      `;
    }

    db.query(sql, params, (err, results) => {
      if (err) {
        console.error('Error fetching subcategories:', err);
        return res.status(500).json({ message: 'Error retrieving subcategories' });
      }
      res.status(200).json(results);
    });
  });

  app.put('/update-subcategory/:id', (req, res) => {
    const { id } = req.params;
    const { category_id, name } = req.body;
    if (!category_id || !name) {
      return res.status(400).json({ message: 'Category ID and Subcategory name are required' });
    }
    const sql = 'UPDATE subcategories SET category_id = ?, name = ? WHERE id = ?';
    db.query(sql, [category_id, name, id], (err) => {
      if (err) {
        console.error('Error updating subcategory:', err);
        return res.status(500).json({ message: 'Error updating subcategory' });
      }
      res.status(200).json({ message: 'Subcategory updated successfully' });
    });
  });

  app.delete('/delete-subcategory/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM subcategories WHERE id = ?';
    db.query(sql, [id], (err) => {
      if (err) {
        console.error('Error deleting subcategory:', err);
        return res.status(500).json({ message: 'Error deleting subcategory' });
      }
      res.status(200).json({ message: 'Subcategory deleted successfully' });
    });
  });

  app.post('/add-subsubcategory', (req, res) => {
    const {
      category_id,
      subcategory_id,
      name,
      title,
      description,
      meta_description,
      meta_keywords,
      sections
    } = req.body;

    if (!category_id || !subcategory_id || !name) {
      return res.status(400).json({ message: 'Category ID, Subcategory ID and Name are required' });
    }

    let sectionsData = [];
    
    if (sections && Array.isArray(sections)) {
      sectionsData = sections.map(section => ({
        title: section.title || '',
        description: section.description || '',
        image: section.image || ''
      }));
      
      console.log('Processed sections for adding:', sectionsData);
    }
    
    // Convert to JSON string for storage
    const sectionsJson = JSON.stringify(sectionsData);

    const sql = `INSERT INTO subsubcategories 
      (category_id, subcategory_id, name, title, description, meta_description, meta_keywords, sections) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [
      category_id,
      subcategory_id,
      name,
      title || null,
      description || null,
      meta_description || null,
      meta_keywords || null,
      sectionsJson // Store as JSON string
    ], (err, result) => {
      if (err) {
        console.error('Error inserting sub-sub-category:', err);
        return res.status(500).json({ message: 'Error inserting sub-sub-category' });
      }
      res.status(200).json({
        message: 'Sub-sub-category added successfully',
        id: result.insertId
      });
    });
  });

  app.get('/subsubcategories', (req, res) => {
    const sql = `
      SELECT ssc.id, ssc.name, ssc.category_id, ssc.subcategory_id,
             ssc.description, ssc.title, ssc.created_at, ssc.meta_keywords, ssc.meta_description,
             c.name AS category_name,
             sc.name AS subcategory_name
      FROM subsubcategories ssc
      LEFT JOIN category c ON ssc.category_id = c.id
      LEFT JOIN subcategories sc ON ssc.subcategory_id = sc.id
      ORDER BY ssc.created_at DESC
    `;
    db.query(sql, (err, results) => {
      if (err) {
        console.error('Error fetching sub-sub-categories:', err);
        return res.status(500).json({ message: 'Error retrieving sub-sub-categories' });
      }
      res.status(200).json(results);
    });
  });
  
  app.get('/subsubcategories/:id', (req, res) => {
    const { id } = req.params;
    const sql = `
      SELECT ssc.*,
             c.name AS category_name,
             sc.name AS subcategory_name
      FROM subsubcategories ssc
      LEFT JOIN category c ON ssc.category_id = c.id
      LEFT JOIN subcategories sc ON ssc.subcategory_id = sc.id
      WHERE ssc.id = ?
    `;

    db.query(sql, [id], (err, results) => {
      if (err) {
        console.error('Error fetching sub-sub-category:', err);
        return res.status(500).json({ message: 'Error retrieving sub-sub-category' });
      }

      if (results.length === 0) {
        return res.status(404).json({ message: 'Sub-sub-category not found' });
      }

      const result = results[0];

      // Parse sections JSON
      if (result.sections && typeof result.sections === 'string') {
        try {
          result.sections = JSON.parse(result.sections);
        } catch (e) {
          console.error('Error parsing sections:', e);
          result.sections = [];
        }
      } else {
        result.sections = [];
      }

      res.status(200).json(result);
    });
  });

  // FIXED update-subsubcategory endpoint - only one implementation
  app.put('/update-subsubcategory/:id', (req, res) => {
    const { id } = req.params;
    const {
      category_id,
      subcategory_id,
      name,
      title,
      description,
      meta_description,
      meta_keywords,
      sections
    } = req.body;

    console.log('Update request body:', req.body);

    if (!category_id || !subcategory_id || !name) {
      return res.status(400).json({ message: 'Category ID, Subcategory ID and Name are required' });
    }

    // Process sections data
    let processedSections = [];
    
    try {
      // Check if sections is already an array
      if (Array.isArray(sections)) {
        processedSections = [...sections];
      }
      // Check if sections is a JSON string
      else if (typeof sections === 'string') {
        // Try to parse if it looks like JSON
        if (sections.trim().startsWith('[')) {
          processedSections = JSON.parse(sections);
        }
        // If it's a string but not JSON format, create a default section
        else if (sections.trim()) {
          processedSections = [{ title: 'Section', description: sections }];
        }
      }
      
      // Process each section with images
      for (let i = 0; i < processedSections.length; i++) {
        const section = processedSections[i] || {};
        
        // Ensure section has required fields
        processedSections[i] = {
          title: section.title || '',
          description: section.description || '',
          image: section.image || ''
        };

        // Handle base64 image data
        if (section.image && typeof section.image === 'string' && section.image.startsWith('data:image')) {
          try {
            // Ensure directory exists
            if (!fs.existsSync(sectionsDir)) {
              fs.mkdirSync(sectionsDir, { recursive: true });
            }

            // Extract image data and type
            const matches = section.image.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);

            if (matches && matches.length === 3) {
              const imageType = matches[1];
              const base64Data = matches[2];
              const buffer = Buffer.from(base64Data, 'base64');

              // Generate unique filename
              const filename = `section_${id}_${i}_${Date.now()}.${imageType}`;
              const filepath = path.join(sectionsDir, filename);

              // Save the file
              fs.writeFileSync(filepath, buffer);

              // Update image path
              processedSections[i].image = `/uploads/sections/${filename}`;
              console.log(`Saved image for section ${i}: ${processedSections[i].image}`);
            }
          } catch (err) {
            console.error('Error processing image for section', i, ':', err);
          }
        }
      }
    } catch (error) {
      console.error('Error processing sections:', error);
      processedSections = [];
    }

    console.log('Final processed sections:', processedSections);
    
    // Convert sections to JSON string
    const sectionsJson = JSON.stringify(processedSections);

    const sql = `
      UPDATE subsubcategories 
      SET 
        category_id = ?, 
        subcategory_id = ?, 
        name = ?,
        title = ?,
        description = ?,
        meta_description = ?,
        meta_keywords = ?,
        sections = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [
        category_id,
        subcategory_id,
        name,
        title || null,
        description || null,
        meta_description || null,
        meta_keywords || null,
        sectionsJson,
        id
      ],
      (err, result) => {
        if (err) {
          console.error('Error updating sub-sub-category:', err);
          return res.status(500).json({
            message: 'Error updating sub-sub-category',
            error: err.message
          });
        }

        // Return the updated record
        const selectSql = `
          SELECT ssc.*,
            c.name AS category_name,
            sc.name AS subcategory_name
          FROM subsubcategories ssc
          LEFT JOIN category c ON ssc.category_id = c.id
          LEFT JOIN subcategories sc ON ssc.subcategory_id = sc.id
          WHERE ssc.id = ?
        `;

        db.query(selectSql, [id], (selectErr, selectResult) => {
          if (selectErr) {
            console.error('Error fetching updated record:', selectErr);
            return res.status(200).json({
              message: 'Sub-sub-category updated successfully',
              id: id
            });
          }

          const updatedRecord = selectResult[0];

          // Parse sections if they exist
          if (updatedRecord.sections && typeof updatedRecord.sections === 'string') {
            try {
              updatedRecord.sections = JSON.parse(updatedRecord.sections);
            } catch (e) {
              console.error('Error parsing sections:', e);
              updatedRecord.sections = [];
            }
          } else {
            updatedRecord.sections = [];
          }

          res.status(200).json(updatedRecord);
        });
      }
    );
  });

  app.delete('/delete-subsubcategory/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM subsubcategories WHERE id = ?';
    db.query(sql, [id], (err) => {
      if (err) {
        console.error('Error deleting sub-sub-category:', err);
        return res.status(500).json({ message: 'Error deleting sub-sub-category' });
      }
      res.status(200).json({ message: 'Sub-sub-category deleted successfully' });
    });
  });

  // Image upload endpoints
  app.post('/upload-section-image', (req, res) => {
    console.log('Received upload request');
    
    // Check if file exists in the request
    if (!req.files || !req.files.image) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
  
    const file = req.files.image;
    console.log('Uploading file:', file.name, 'Size:', file.size);
    
    // Generate unique filename
    const filename = `section_${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    const filepath = path.join(sectionsDir, filename);
    
    console.log('Saving file to:', filepath);
    
    // Ensure directory exists
    if (!fs.existsSync(sectionsDir)) {
      fs.mkdirSync(sectionsDir, { recursive: true });
    }
    
    // Move the file
    file.mv(filepath, (err) => {
      if (err) {
        console.error('Error uploading file:', err);
        return res.status(500).json({ message: 'Error uploading file', error: err.message });
      }
      
      const relativePath = `/uploads/sections/${filename}`;
      console.log('File saved successfully. Path:', relativePath);
      
      // Return the URL to access the file
      res.status(200).json({
        filename,
        path: relativePath
      });
    });
  });
  
  // Base64 handling endpoint
  app.post('/api/upload-base64-image', (req, res) => {
    try {
      const { base64Image } = req.body;
      
      if (!base64Image) {
        return res.status(400).json({ message: 'No image data provided' });
      }
      
      // Extract image data and type
      const matches = base64Image.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
      
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ message: 'Invalid image format' });
      }
      
      const imageType = matches[1];
      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, 'base64');
      
      // Ensure directory exists
      if (!fs.existsSync(sectionsDir)) {
        fs.mkdirSync(sectionsDir, { recursive: true });
      }
      
      // Generate unique filename
      const filename = `section_${Date.now()}.${imageType}`;
      const filepath = path.join(sectionsDir, filename);
      
      // Save the file
      fs.writeFileSync(filepath, buffer);
      
      // Return the URL path
      const relativePath = `/uploads/sections/${filename}`;
      res.status(200).json({
        success: true,
        path: relativePath
      });
    } catch (error) {
      console.error('Error processing base64 image:', error);
      res.status(500).json({ 
        message: 'Error processing image',
        error: error.message
      });
    }
  });

  // Search route
  app.get('/api/search', (req, res) => {
    const { query } = req.query;

    if (!query || query.trim() === '') {
      return res.json([]);
    }

    const searchTerm = `%${query}%`;

    const sql = `
      SELECT 'category' as type, id, name, NULL as parent_name, NULL as parent_id
      FROM category 
      WHERE name LIKE ?
      
      UNION ALL
      
      SELECT 'subcategory' as type, sc.id, sc.name, c.name as parent_name, sc.category_id as parent_id
      FROM subcategories sc
      JOIN category c ON sc.category_id = c.id
      WHERE sc.name LIKE ?
      
      UNION ALL
      
      SELECT 'subsubcategory' as type, ssc.id, ssc.name, sc.name as parent_name, ssc.subcategory_id as parent_id
      FROM subsubcategories ssc
      JOIN subcategories sc ON ssc.subcategory_id = sc.id
      WHERE ssc.name LIKE ?
      
      LIMIT 15
    `;

    db.query(sql, [searchTerm, searchTerm, searchTerm], (err, results) => {
      if (err) {
        console.error('Error performing search:', err);
        return res.status(500).json({ message: 'Error performing search' });
      }

      // Group results by type
      const groupedResults = {
        categories: results.filter(item => item.type === 'category'),
        subcategories: results.filter(item => item.type === 'subcategory'),
        subsubcategories: results.filter(item => item.type === 'subsubcategory')
      };

      res.json(groupedResults);
    });
  });

  // Trademarks API route
  app.get('/api/trademarks', async (req, res) => {
    try {
      // Extract query parameters
      const {
        word_mark = '',
        class_number = '',
        status = 'Registered',
        limit = 10,
        offset = 0,
        match_type = 'SMART'
      } = req.query;

      // Build the URL with query parameters
      const params = new URLSearchParams();
      if (word_mark) params.append('word_mark', word_mark);
      if (class_number) params.append('class_number', class_number);
      if (status) params.append('status', status);
      params.append('limit', limit);
      params.append('offset', offset);
      params.append('match_type', match_type);

      const url = `https://api.binbash.ai/api/v2/trademarks/?${params.toString()}`;

      const options = {
        method: 'GET',
        headers: {
          'Authorization': 'Api-Key tp0eNVXO.dhrUDasfjG2f6jD0ufk5em1wJayTPgTp',
          'Accept': 'application/json'
        }
      };

      const response = await fetch(url, options);

      // Check content type
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error('API returned non-JSON response:', contentType);
        return res.status(502).json({
          message: 'External API returned an invalid response format'
        });
      }

      // Handle error responses
      if (!response.ok) {
        console.error('External API error:', response.status, response.statusText);
        return res.status(response.status).json({
          message: `Error from external API: ${response.statusText}`
        });
      }

      // Parse JSON response
      const data = await response.json();
      return res.status(200).json(data);

    } catch (error) {
      console.error('API Error:', error);
      return res.status(500).json({
        message: 'Internal server error',
        error: error.message
      });
    }
  });

  // Users route
  app.get("/users", (req, res) => {
    const query = "SELECT * FROM users";
    db.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching data:", err);
        res.status(500).json({ message: "Error retrieving data" });
        return;
      }
      res.json(results);
    });
  });
  
};