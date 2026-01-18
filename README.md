# Manga Verse - Full-Stack Manga Reading Platform

A modern, full-stack manga reading platform built with React and Node.js.

## 🚀 Features

- **Browse Manga**: View featured and all manga with search functionality
- **Read Chapters**: Vertical scroll reader with chapter navigation
- **Admin Dashboard**: Manage manga, upload chapters, view statistics
- **Authentication**: JWT-based admin authentication
- **File Upload**: Upload manga covers and chapter pages
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router 6
- Vite
- CSS (custom design system)

**Backend:**
- Node.js
- Express
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Setup

1. **Clone and install dependencies:**
   ```bash
   cd manga-verse-react
   npm install
   cd backend
   npm install
   ```

2. **Configure environment:**
   ```bash
   # In backend folder, copy .env.example to .env
   cp .env.example .env
   # Edit .env with your MongoDB connection string
   ```

3. **Seed the database (optional):**
   ```bash
   cd backend
   npm run seed
   ```

4. **Run development servers:**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   npm run dev
   ```

5. **Open http://localhost:5173**

## 🔐 Default Admin Login
- Username: `admin`
- Password: `admin`

## 📁 Project Structure

```
manga-verse-react/
├── src/                  # React frontend
│   ├── components/       # Reusable components
│   ├── pages/            # Page components
│   ├── context/          # React contexts
│   ├── services/         # API services
│   └── styles/           # Global styles
├── backend/              # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   └── uploads/          # Uploaded files
└── dist/                 # Production build
```

## 🚀 Deployment

### Build for Production

```bash
# Build frontend
npm run build

# Start backend (serves frontend in production)
cd backend
NODE_ENV=production npm start
```

### Environment Variables (Production)

```env
MONGODB_URI=mongodb+srv://your-atlas-connection
JWT_SECRET=your-secure-secret-key
PORT=5000
NODE_ENV=production
```

### Deploy to Render/Railway/Heroku

1. Connect your GitHub repository
2. Set build command: `npm install && npm run build && cd backend && npm install`
3. Set start command: `cd backend && npm start`
4. Add environment variables
5. Deploy!

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | User login |
| POST | /api/auth/register | User registration |
| GET | /api/manga | Get all manga |
| GET | /api/manga/:id | Get single manga |
| POST | /api/manga | Create manga (admin) |
| PUT | /api/manga/:id | Update manga (admin) |
| DELETE | /api/manga/:id | Delete manga (admin) |
| POST | /api/chapters/:mangaId | Add chapter (admin) |
| POST | /api/upload/cover | Upload cover image |
| POST | /api/upload/pages/:mangaId | Upload chapter pages |

## 📄 License

MIT License
