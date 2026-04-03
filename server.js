const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory data store for notes
let notes = [
  {
    id: 1,
    title: 'Welcome to Notes App',
    content: 'This is your first note. You can create, edit, and delete notes using this application.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let nextId = 2;

// Helper function to find note by ID
const findNoteById = (id) => {
  return notes.find(note => note.id === parseInt(id));
};

// API Routes

// GET /api/notes - Get all notes
app.get('/api/notes', (req, res) => {
  try {
    res.json({
      success: true,
      data: notes,
      count: notes.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve notes'
    });
  }
});

// GET /api/notes/:id - Get a single note by ID
app.get('/api/notes/:id', (req, res) => {
  try {
    const note = findNoteById(req.params.id);
    
    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found'
      });
    }
    
    res.json({
      success: true,
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve note'
    });
  }
});

// POST /api/notes - Create a new note
app.post('/api/notes', (req, res) => {
  try {
    const { title, content } = req.body;
    
    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required'
      });
    }
    
    if (title.trim().length === 0 || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Title and content cannot be empty'
      });
    }
    
    const newNote = {
      id: nextId++,
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    notes.push(newNote);
    
    res.status(201).json({
      success: true,
      data: newNote,
      message: 'Note created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create note'
    });
  }
});

// PUT /api/notes/:id - Update an existing note
app.put('/api/notes/:id', (req, res) => {
  try {
    const note = findNoteById(req.params.id);
    
    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found'
      });
    }
    
    const { title, content } = req.body;
    
    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required'
      });
    }
    
    if (title.trim().length === 0 || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Title and content cannot be empty'
      });
    }
    
    // Update note
    note.title = title.trim();
    note.content = content.trim();
    note.updatedAt = new Date().toISOString();
    
    res.json({
      success: true,
      data: note,
      message: 'Note updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update note'
    });
  }
});

// DELETE /api/notes/:id - Delete a note
app.delete('/api/notes/:id', (req, res) => {
  try {
    const noteIndex = notes.findIndex(note => note.id === parseInt(req.params.id));
    
    if (noteIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Note not found'
      });
    }
    
    const deletedNote = notes.splice(noteIndex, 1)[0];
    
    res.json({
      success: true,
      data: deletedNote,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete note'
    });
  }
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api/notes`);
});

// Made with Bob
