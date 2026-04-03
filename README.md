# 📝 Notes App

A full-stack blog/notes application built with Node.js, Express, and vanilla JavaScript. Create, read, update, and delete notes with a clean and intuitive interface.

## ✨ Features

- ✅ **Create Notes** - Add new notes with title and content
- ✅ **View Notes** - See all your notes in a beautiful card layout
- ✅ **Edit Notes** - Update existing notes easily
- ✅ **Delete Notes** - Remove notes you no longer need
- ✅ **Timestamps** - Track when notes were created and last updated
- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Real-time Updates** - Changes reflect immediately in the UI
- ✅ **Input Validation** - Ensures data integrity
- ✅ **Toast Notifications** - User-friendly feedback messages

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **CORS** - Cross-Origin Resource Sharing middleware

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern features (Grid, Flexbox, Animations)
- **Vanilla JavaScript** - No frameworks, pure JS with Fetch API

### Data Storage
- **In-Memory Storage** - Notes stored in an array (resets on server restart)

## 📁 Project Structure

```
test-project/
├── package.json          # Project dependencies and scripts
├── server.js             # Express server and API endpoints
├── README.md             # Project documentation
└── public/               # Frontend files
    ├── index.html        # Main HTML structure
    ├── styles.css        # Application styling
    └── app.js            # Frontend JavaScript logic
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd test-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

The application will be running and ready to use!

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api/notes
```

### Endpoints

#### 1. Get All Notes
```http
GET /api/notes
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Note Title",
      "content": "Note content here...",
      "createdAt": "2026-04-03T14:00:00.000Z",
      "updatedAt": "2026-04-03T14:00:00.000Z"
    }
  ],
  "count": 1
}
```

#### 2. Get Single Note
```http
GET /api/notes/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Note Title",
    "content": "Note content here...",
    "createdAt": "2026-04-03T14:00:00.000Z",
    "updatedAt": "2026-04-03T14:00:00.000Z"
  }
}
```

#### 3. Create Note
```http
POST /api/notes
Content-Type: application/json

{
  "title": "New Note",
  "content": "This is the content of my new note."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "title": "New Note",
    "content": "This is the content of my new note.",
    "createdAt": "2026-04-03T14:00:00.000Z",
    "updatedAt": "2026-04-03T14:00:00.000Z"
  },
  "message": "Note created successfully"
}
```

#### 4. Update Note
```http
PUT /api/notes/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content here..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Updated Title",
    "content": "Updated content here...",
    "createdAt": "2026-04-03T14:00:00.000Z",
    "updatedAt": "2026-04-03T14:30:00.000Z"
  },
  "message": "Note updated successfully"
}
```

#### 5. Delete Note
```http
DELETE /api/notes/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Deleted Note",
    "content": "This note was deleted.",
    "createdAt": "2026-04-03T14:00:00.000Z",
    "updatedAt": "2026-04-03T14:00:00.000Z"
  },
  "message": "Note deleted successfully"
}
```

### Error Responses

All endpoints return error responses in this format:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## 🎨 Features Walkthrough

### Creating a Note
1. Fill in the title and content fields
2. Click "Create Note"
3. The note appears in the notes list immediately

### Editing a Note
1. Click the "Edit" button on any note card
2. The form populates with the note's data
3. Make your changes
4. Click "Update Note"

### Deleting a Note
1. Click the "Delete" button on any note card
2. Confirm the deletion in the popup
3. The note is removed from the list

## 🔧 Configuration

### Change Port
Edit `server.js` and modify the PORT constant:
```javascript
const PORT = process.env.PORT || 3000;
```

Or set an environment variable:
```bash
PORT=8080 npm start
```

## 📝 Notes

- **Data Persistence:** Notes are stored in memory and will be lost when the server restarts. For production use, integrate a database (MongoDB, PostgreSQL, etc.)
- **Security:** This is a demo application. For production, add authentication, authorization, and additional security measures
- **Scalability:** Consider adding pagination for large numbers of notes

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## 🎯 Future Enhancements

- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement user authentication
- [ ] Add search and filter functionality
- [ ] Support for markdown in note content
- [ ] Tags/categories for notes
- [ ] Export notes to PDF/Markdown
- [ ] Dark mode toggle
- [ ] Note sharing functionality

---

**Happy Note Taking! 📝**