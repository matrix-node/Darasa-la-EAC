# 🎓 Darasa la EAC by MATRIX

<div align="center">

![Darasa la EAC](https://img.shields.io/badge/Darasa%20la%20EAC-Digital%20Education-ea2a33?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)
![Express](https://img.shields.io/badge/Express-4.18-000000?style=flat-square&logo=express)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite)

**Empowering East African youth with digital skills in local languages**

[Live Demo](#) • [Features](#features) • [Getting Started](#getting-started) • [API Documentation](#api-documentation)

</div>

---

## 📖 About

**Darasa la EAC** (EAC Classroom) is a digital education platform designed to provide free, high-quality tech education to youth across the East African Community. The platform supports multiple languages including **Swahili**, **English**, and **French**, making digital literacy accessible to everyone regardless of their primary language.

### 🌍 Why Darasa la EAC?

- **Language Accessibility**: Learn in Swahili, English, or French
- **Regional Focus**: Content tailored for East African context
- **100% Free**: No cost barriers to education
- **Mobile-First**: Works on low-bandwidth connections

---

## ✨ Features

- 🌐 **Multi-language Support** - Swahili, English, French
- 🌙 **Dark/Light Mode** - Comfortable viewing in any environment
- 🔐 **User Authentication** - Secure signup/login with JWT
- 📚 **Course Catalog** - Browse and filter courses
- 👤 **User Profiles** - Track progress and achievements
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Fast Performance** - Built with Vite for optimal speed

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling (via CDN)

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **sql.js** - SQLite database (pure JS)
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (v20+ recommended)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/darasa-la-eac.git
   cd darasa-la-eac
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

### Configuration

1. **Frontend environment** (optional)
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

2. **Backend environment** (required for auth)
   ```bash
   cp server/.env.example server/.env
   ```
   Edit `server/.env`:
   ```env
   PORT=4000
   JWT_SECRET=your_super_secret_key_change_this_in_production
   FRONTEND_ORIGIN=http://localhost:3000
   DATABASE_FILE=./database.sqlite
   ```

   ⚠️ **IMPORTANT**: Change `JWT_SECRET` to a strong, random value in production!

### Running the Application

**Development mode (2 terminals):**

Terminal 1 - Frontend:
```bash
npm run dev
```
Frontend runs at: http://localhost:3000

Terminal 2 - Backend:
```bash
cd server
npm start
```
Backend API runs at: http://localhost:4000

**Production build:**
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
darasa-la-eac/
├── components/           # Reusable React components
│   ├── Layout.tsx       # Main layout wrapper
│   └── ProtectedRoute.tsx # Auth guard component
├── contexts/            # React contexts
│   ├── AppContext.tsx   # Theme, language settings
│   └── AuthContext.tsx  # Authentication state
├── pages/               # Page components
│   ├── Home.tsx         # Landing page
│   ├── Catalog.tsx      # Course listing
│   ├── Lesson.tsx       # Lesson view
│   ├── Profile.tsx      # User dashboard
│   ├── Login.tsx        # Login form
│   ├── Signup.tsx       # Registration form
│   ├── About.tsx        # About page
│   └── Contact.tsx      # Contact form
├── translations/        # i18n translations
│   └── index.ts         # SW, EN, FR translations
├── server/              # Backend API
│   ├── index.js         # Express server entry
│   ├── db.js            # SQLite database setup
│   ├── routes/
│   │   └── auth.js      # Auth endpoints
│   ├── package.json     # Server dependencies
│   └── .env.example     # Environment template
├── App.tsx              # Main app component
├── index.tsx            # React entry point
├── types.ts             # TypeScript types
├── vite.config.ts       # Vite configuration
├── package.json         # Frontend dependencies
└── README.md            # This file
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:4000/api
```

### Endpoints

#### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/signup` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/profile` | Get user profile | Yes (Bearer token) |

#### POST /signup
```json
// Request
{
  "name": "Juma Baraka",
  "email": "juma@example.com",
  "password": "securepassword"
}

// Response
{
  "user": { "id": 1, "name": "Juma Baraka", "email": "juma@example.com" },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### POST /login
```json
// Request
{
  "email": "juma@example.com",
  "password": "securepassword"
}

// Response
{
  "user": { "id": 1, "name": "Juma Baraka", "email": "juma@example.com" },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### GET /profile
```
Authorization: Bearer <token>

// Response
{
  "user": { "id": 1, "name": "Juma Baraka", "email": "juma@example.com", "created_at": "2024-01-01" }
}
```

---

## 🌐 Internationalization

The app supports three languages:

| Code | Language |
|------|----------|
| `sw` | Kiswahili (default) |
| `en` | English |
| `fr` | Français |

Translations are managed in `translations/index.ts`. To add a new language, add a new key to the translations object following the existing structure.

---

## 🚢 Deployment

### Frontend (Static Hosting)

Build the frontend:
```bash
npm run build
```

Deploy the `dist/` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### Backend (Node.js Hosting)

The server can be deployed to:
- Railway
- Render
- Fly.io
- DigitalOcean App Platform
- Any VPS with Node.js

Set environment variables on your hosting platform:
```env
PORT=4000
JWT_SECRET=your_production_secret
FRONTEND_ORIGIN=https://your-frontend-domain.com
DATABASE_FILE=./database.sqlite
```

---

## 🔒 Security Notes

1. **Never commit `.env` files** - They contain secrets
2. **Use strong JWT_SECRET** - Generate with: `openssl rand -base64 32`
3. **HTTPS in production** - Always use SSL/TLS
4. **CORS configuration** - Set `FRONTEND_ORIGIN` to your actual domain

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

**Darasa la EAC Team**
- Email: support@darasalaeac.org
- Location: East African Community HQ, Arusha, Tanzania

---

<div align="center">

**Built with ❤️ for East African Youth**

*Elimu ya Kidijitali kwa Wote - Digital Education for All*

</div>