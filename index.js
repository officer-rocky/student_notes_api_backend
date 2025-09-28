const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// File to store notes
const DATA_FILE = 'notes.json';

// Load notes from file if exists, else start with empty array
let notes = [];
if (fs.existsSync(DATA_FILE)) {
    notes = JSON.parse(fs.readFileSync(DATA_FILE));
}

// Helper function to save notes to file
function saveNotes() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

// ================== CRUD ENDPOINTS ==================

// Create a new note
app.post('/notes', (req, res) => {
    const { title, content, tags } = req.body;

    // Input validation
    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
    }

    const note = {
        id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
        title,
        content,
        tags: tags || [],
        createdAt: new Date(),
        updatedAt: new Date()
    };

    notes.push(note);
    saveNotes();
    res.status(201).json(note);
});

// Get all notes (with optional filtering)
app.get('/notes', (req, res) => {
    const { tag, search } = req.query;
    let filteredNotes = notes;

    if (tag) {
        filteredNotes = filteredNotes.filter(note => note.tags.includes(tag));
    }

    if (search) {
        filteredNotes = filteredNotes.filter(
            note => note.title.includes(search) || note.content.includes(search)
        );
    }

    res.json(filteredNotes);
});

// Get a single note by ID
app.get('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json(note);
});

// Update a note
app.put('/notes/:id', (req, res) => {
    const note = notes.find(n => n.id === parseInt(req.params.id));
    if (!note) return res.status(404).json({ error: "Note not found" });

    const { title, content, tags } = req.body;

    if (title) note.title = title;
    if (content) note.content = content;
    if (tags) note.tags = tags;

    note.updatedAt = new Date();
    saveNotes();
    res.json(note);
});

// Delete a note
app.delete('/notes/:id', (req, res) => {
    const index = notes.findIndex(n => n.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Note not found" });

    const deletedNote = notes.splice(index, 1);
    saveNotes();
    res.json(deletedNote[0]);
});

// Start server
app.get('/', (req, res) => {
    res.send('Welcome to Student Notes API! Use /notes endpoint to manage notes.');
});
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
