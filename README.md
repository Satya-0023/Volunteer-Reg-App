# 🚀 Volunteer Registration App

A modern, full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing volunteer registrations with a beautiful, responsive UI.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0+-orange)
![Express](https://img.shields.io/badge/Express-4.18.2-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-38B2AC)

## ✨ Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Real-time Updates**: Live dashboard with applicant statistics
- **Form Validation**: Client and server-side validation
- **Admin Dashboard**: Complete management interface
- **Mobile Responsive**: Works perfectly on all devices
- **Security**: Rate limiting, CORS, and input sanitization
- **Testing**: Comprehensive test suite included

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Jest & Supertest** - Testing framework

### Development Tools
- **Nodemon** - Auto-restart server
- **Concurrently** - Run multiple commands
- **ESLint** - Code linting

## 📁 Project Structure

```
volunteer-reg-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Admin.jsx
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                 # Express backend
│   ├── controllers/       # Business logic
│   ├── models/           # Database schemas
│   ├── routes/           # API routes
│   ├── test/             # Test files
│   ├── app.js           # Main server file
│   └── package.json
├── package.json          # Root package.json
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/volunteer-reg-app.git
   cd volunteer-reg-app
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp server/env.example server/.env
   
   # Edit server/.env with your MongoDB URI
   MONGO_URI=mongodb://localhost:27017/volunteer-app
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 📋 Available Scripts

### Root Level
```bash
npm run dev          # Start both client and server
npm run server       # Start only the server
npm run client       # Start only the client
npm run install-all  # Install all dependencies
npm run build        # Build for production
npm run start        # Start production server
```

### Client (Frontend)
```bash
cd client
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Server (Backend)
```bash
cd server
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/applicants` | Get all applicants |
| `POST` | `/api/applicants` | Create new applicant |
| `GET` | `/api/applicants/:id` | Get applicant by ID |
| `DELETE` | `/api/applicants/:id` | Delete applicant |
| `GET` | `/health` | Health check |

### Example API Usage

```javascript
// Create a new applicant
const response = await fetch('/api/applicants', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Volunteer'
  })
});
```

## 🎨 Features Overview

### Home Page
- **Hero Section**: Engaging call-to-action with gradient text
- **Features**: Highlighted benefits with animated icons
- **Statistics**: Dynamic stats with hover effects
- **Testimonials**: Social proof with beautiful cards
- **Responsive Design**: Perfect on all screen sizes

### Registration Form
- **Real-time Validation**: Instant feedback on form errors
- **Success/Error States**: Clear user feedback
- **Loading States**: Smooth loading animations
- **Accessibility**: Screen reader friendly
- **Mobile Optimized**: Touch-friendly interface

### Admin Dashboard
- **Statistics Cards**: Visual data representation
- **Applicant Table**: Sortable and searchable
- **Real-time Updates**: Live data refresh
- **Responsive Table**: Works on mobile devices
- **Status Management**: Track application status

## 🧪 Testing

### Run Tests
```bash
cd server
npm test
```

### Test Coverage
- **API Endpoints**: All CRUD operations tested
- **Validation**: Form validation tests
- **Error Handling**: Error response tests
- **Database**: MongoDB integration tests

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set build command: `cd client && npm run build`
3. Set output directory: `client/dist`
4. Deploy!

### Backend (Render)
1. Create new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `cd server && npm install`
4. Set start command: `cd server && npm start`
5. Add environment variables
6. Deploy!

### Environment Variables for Production
```env
MONGO_URI=your_mongodb_atlas_uri
PORT=5000
NODE_ENV=production
```

## 🔒 Security Features

- **Rate Limiting**: Prevents abuse
- **CORS Protection**: Secure cross-origin requests
- **Input Validation**: Server-side validation
- **Helmet**: Security headers
- **Error Handling**: Graceful error responses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS
- **Vite** for the fast build tool
- **Express.js** for the web framework
- **MongoDB** for the database

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ using the MERN stack** 