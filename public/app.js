// API Base URL
const API_URL = '/api/notes';

// DOM Elements
const noteForm = document.getElementById('note-form');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');
const notesContainer = document.getElementById('notes-container');
const notesCount = document.getElementById('notes-count');
const editorTitle = document.getElementById('editor-title');
const submitBtn = document.getElementById('submit-btn');
const submitText = document.getElementById('submit-text');
const cancelBtn = document.getElementById('cancel-btn');
const toast = document.getElementById('toast');

// State
let editingNoteId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    noteForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
}

// Load all notes
async function loadNotes() {
    try {
        showLoading();
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.success) {
            displayNotes(data.data);
            updateNotesCount(data.count);
        } else {
            showToast('Failed to load notes', 'error');
        }
    } catch (error) {
        console.error('Error loading notes:', error);
        showToast('Error loading notes', 'error');
        showEmptyState();
    }
}

// Display notes in the UI
function displayNotes(notes) {
    if (notes.length === 0) {
        showEmptyState();
        return;
    }
    
    notesContainer.innerHTML = notes
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .map(note => createNoteCard(note))
        .join('');
    
    // Add event listeners to action buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => handleEdit(btn.dataset.id));
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => handleDelete(btn.dataset.id));
    });
}

// Create HTML for a note card
function createNoteCard(note) {
    const createdDate = new Date(note.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    const updatedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    return `
        <div class="note-card" data-id="${note.id}">
            <h3>${escapeHtml(note.title)}</h3>
            <p>${escapeHtml(note.content)}</p>
            <div class="note-meta">
                <span>Created: ${createdDate}</span>
                <span>Updated: ${updatedDate}</span>
            </div>
            <div class="note-actions">
                <button class="btn-edit" data-id="${note.id}">Edit</button>
                <button class="btn-delete" data-id="${note.id}">Delete</button>
            </div>
        </div>
    `;
}

// Handle form submission (create or update)
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();
    
    if (!title || !content) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    const noteData = { title, content };
    
    try {
        submitBtn.disabled = true;
        
        if (editingNoteId) {
            await updateNote(editingNoteId, noteData);
        } else {
            await createNote(noteData);
        }
        
        resetForm();
        await loadNotes();
    } catch (error) {
        console.error('Error submitting form:', error);
        showToast('Error saving note', 'error');
    } finally {
        submitBtn.disabled = false;
    }
}

// Create a new note
async function createNote(noteData) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(noteData)
    });
    
    const data = await response.json();
    
    if (data.success) {
        showToast('Note created successfully!', 'success');
    } else {
        throw new Error(data.error || 'Failed to create note');
    }
}

// Update an existing note
async function updateNote(id, noteData) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(noteData)
    });
    
    const data = await response.json();
    
    if (data.success) {
        showToast('Note updated successfully!', 'success');
    } else {
        throw new Error(data.error || 'Failed to update note');
    }
}

// Handle edit button click
async function handleEdit(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();
        
        if (data.success) {
            const note = data.data;
            noteTitleInput.value = note.title;
            noteContentInput.value = note.content;
            editingNoteId = id;
            
            editorTitle.textContent = 'Edit Note';
            submitText.textContent = 'Update Note';
            cancelBtn.style.display = 'block';
            
            // Scroll to form
            document.querySelector('.editor-section').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            showToast('Failed to load note', 'error');
        }
    } catch (error) {
        console.error('Error loading note:', error);
        showToast('Error loading note', 'error');
    }
}

// Handle delete button click
async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this note?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Note deleted successfully!', 'success');
            
            // If we're editing the note being deleted, reset the form
            if (editingNoteId === id) {
                resetForm();
            }
            
            await loadNotes();
        } else {
            showToast(data.error || 'Failed to delete note', 'error');
        }
    } catch (error) {
        console.error('Error deleting note:', error);
        showToast('Error deleting note', 'error');
    }
}

// Reset form to initial state
function resetForm() {
    noteForm.reset();
    editingNoteId = null;
    editorTitle.textContent = 'Create New Note';
    submitText.textContent = 'Create Note';
    cancelBtn.style.display = 'none';
}

// Update notes count display
function updateNotesCount(count) {
    notesCount.textContent = `${count} ${count === 1 ? 'note' : 'notes'}`;
}

// Show loading state
function showLoading() {
    notesContainer.innerHTML = '<div class="loading">Loading notes...</div>';
}

// Show empty state
function showEmptyState() {
    notesContainer.innerHTML = '<div class="empty-state">No notes yet. Create your first note!</div>';
    updateNotesCount(0);
}

// Show toast notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Made with Bob
