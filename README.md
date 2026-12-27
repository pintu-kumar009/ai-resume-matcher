# AI Resume & Job Matcher

An intelligent web application that analyzes resumes against job descriptions and helps candidates understand how well their skills and experience match a particular job role.

The application generates a match score, identifies missing skills, and provides suggestions to improve resume relevance.

## Features

- User registration and login
- Secure authentication using JWT
- Resume and job description analysis
- Resume-job compatibility score
- Identification of missing skills
- Personalized improvement suggestions
- AI-powered analysis using Google Gemini API
- Keyword-based matching as a fallback

## Tech Stack

**Frontend**
- React.js
- Vite
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Bcrypt

**Database & AI**
- MongoDB
- Google Gemini API

## Project Structure

```text
ai-resume-matcher/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

## Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/pintu-kumar009/ai-resume-matcher.git
cd ai-resume-matcher
```

**2. Setup the backend**

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
JWT_SECRET=your_secret_key
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm start
```

**3. Setup the frontend**

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

## How It Works

1. Users create an account or log in.
2. Users enter their resume details and the target job description.
3. The backend processes the submitted information.
4. Google Gemini analyzes the resume against the job requirements.
5. The application displays a match score, missing skills, and improvement suggestions.

## Future Improvements

- PDF and DOCX resume upload
- Resume parsing and automatic skill extraction
- Resume improvement recommendations
- Job application tracking
- Deployment with a live application link

## Developer

**Pintu Kumar**

Full Stack Developer

[GitHub](https://github.com/pintu-kumar009)# AI Resume & Job Matcher

An intelligent web application that analyzes resumes against job descriptions and helps candidates understand how well their skills and experience match a particular job role.

The application generates a match score, identifies missing skills, and provides suggestions to improve resume relevance.

## Features

- User registration and login
- Secure authentication using JWT
- Resume and job description analysis
- Resume-job compatibility score
- Identification of missing skills
- Personalized improvement suggestions
- AI-powered analysis using Google Gemini API
- Keyword-based matching as a fallback

## Tech Stack

**Frontend**
- React.js
- Vite
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Bcrypt

**Database & AI**
- MongoDB
- Google Gemini API

## Project Structure

```text
ai-resume-matcher/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

## Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/pintu-kumar009/ai-resume-matcher.git
cd ai-resume-matcher
```

**2. Setup the backend**

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
JWT_SECRET=your_secret_key
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm start
```

**3. Setup the frontend**

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

## How It Works

1. Users create an account or log in.
2. Users enter their resume details and the target job description.
3. The backend processes the submitted information.
4. Google Gemini analyzes the resume against the job requirements.
5. The application displays a match score, missing skills, and improvement suggestions.

## Future Improvements

- PDF and DOCX resume upload
- Resume parsing and automatic skill extraction
- Resume improvement recommendations
- Job application tracking
- Deployment with a live application link

## Developer

**Pintu Kumar**

Full Stack Developer

[GitHub](https://github.com/pintu-kumar009)