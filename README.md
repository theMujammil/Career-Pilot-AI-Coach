# CareerPilot AI

CareerPilot AI is a modern, personalized AI-powered career development platform. It offers advanced tools like an intelligent resume builder, tailored cover letter generators, and adaptive interview preparation systems, all uniquely curated to boost your professional success.

Powered by [mdrayan001](https://github.com/mdrayan001)

---

## Features
- **AI-Powered Insights**: Industry-specific trends, insights, and continuous data updates.
- **Smart Resume Builder**: Enhance your resume structurally with ATS-friendly feedback loops.
- **Cover Letter Generation**: Job-specific cover letter drafts using generative AI.
- **Interview Preparation**: Practice your interviewing skills with our dynamic feedback system.

## Setup & Local Execution

To run this application locally on your machine, follow these configurations:

### 1. Prerequisites
- Node.js (v18+)
- Postgres Database (Hosted on Neon DB or similar)
- Accounts for Clerk, Google Gemini AI Engine, and Inngest.

### 2. Configure Environment Variables
Create a `.env` file at the root of the project with the following structured keys:

```bash
# Database
DATABASE_URL=postgresql://<user>:<password>@<host>/<database>

# Clerk Authentication Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Google GenAI Settings
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Installation & Database Setup
Install the necessary package prerequisites and sync Prisma with your database:
```bash
npm install
npx prisma generate
npx prisma db push
```

### 4. Running Locally
You need to run Next.js and Inngest concurrently for proper background job processing using the local dev environment:

**Run the app:**
```bash
npm run dev
```

**Run Inngest locally:**
```bash
npx inngest-cli@latest dev
```
Navigate to `http://localhost:3000` to interact with CareerPilot AI.

## Vercel Deployment

CareerPilot AI is straightforward to deploy onto Vercel. 
1. Link your repository via the Vercel Dashboard.
2. In the _Environment Variables_ tab for your Vercel Project, inject all variables located above in your `.env`.
3. Build step includes `npx prisma generate && next build` which is covered out-of-the-box by the package configuration.
4. If you deploy Inngest in the cloud, sync your new production domain path (e.g. `careerpilot-ai.vercel.app/api/inngest`).
