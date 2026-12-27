<<<<<<< HEAD
# AI Resume and Job Matcher

Compares a resume with a job description and shows a match score, missing skills and suggestions.

**Stack:** React (Vite), Node.js, Express, MongoDB (optional), Gemini API (optional).

## Run it
Needs Node.js 20 or newer.

    cd server
    npm install
    cp .env.example .env    # set JWT_SECRET; add MONGODB_URI and a Gemini key if you have them
    npm test
    npm start

In a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

Never commit `.env`. With a key, resume text is sent to Google, so remove your phone and address first.
This runs on your own computer only. Before putting it online, set JWT_SECRET and MONGODB_URI, use HTTPS, rate-limit /api/analyze and update the allowed origin.

## How it works
1. Users sign up or log in. Passwords are hashed with bcrypt and the server returns a JWT.
   The browser keeps it in localStorage (simple, but readable by injected scripts).
2. The React form sends both texts to `POST /api/analyze` with the JWT.
3. The server validates length, then asks Gemini for JSON.
4. The reply is checked and the score is limited to 0-100.
5. With no key, or if the AI call fails, keyword matching is used instead.

## Make it your own before adding it to your CV
- Add password reset by email.
- Add PDF resume upload.
- Deploy it and add the live link here.

## Interview questions to practise
- Why hash passwords instead of encrypting them?
- How does the server know which user sent a request?
- Why check the AI reply instead of trusting it?
- Why does a search for "java" not match "javascript"?
- What happens if the AI service is down?
- Is the score a real ATS score? (No. It is an estimate.)
=======
# ai-resume-matcher
>>>>>>> 08bb864f3097645f94e5331244f34e7349b4eae3
