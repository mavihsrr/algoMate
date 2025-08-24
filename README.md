# CodeMentor: Personalized Learning Recommender for Coding Students

A personalized learning platform for coding students that analyzes code submissions, provides AI-generated insights, and recommends next steps in the learning journey.

## Features

- **Problem Selection**: Search and select from hundreds of LeetCode problems
- **Code Analysis**: Submit code for AI analysis of complexity, style, and optimizations
- **Personalized Recommendations**: Get recommended problems based on your skill level
- **AI-Generated Mini-Lessons**: Receive custom micro-explanations for difficult concepts
- **Algorithm Visualizations**: Watch algorithm visualizations to better understand solution approaches

## Tech Stack

- **Frontend**: React with TypeScript, Tailwind CSS, Shadcn UI components
- **Backend**: FastAPI (Python) with Gemini AI integration
- **Data**: LeetCode problem dataset

## Getting Started

### Prerequisites

- Node.js (v14+)
- Python (v3.8+)
- Google Gemini API key (for AI analysis)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/codementor.git
cd codementor
```

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
```

4. Set up your Gemini API key:
   - Obtain an API key from [Google AI Studio](https://ai.google.dev/)
   - Add your key to the `.env` file in the backend directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

### Running the Application

Use the provided script to run both frontend and backend:

```bash
chmod +x run_app.sh
./run_app.sh
```

Or run them separately:

```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload

# Terminal 2 - Frontend
npm run dev
```

Visit `http://localhost:5173` (or the port shown in your terminal) to see the application.

## Project Structure

- `src/` - Frontend React application
  - `pages/` - Main application pages
  - `components/` - Reusable UI components
  - `hooks/` - Custom React hooks
  - `lib/` - Utility functions

- `backend/` - FastAPI backend
  - `main.py` - API endpoints
  - `leetcode_problems.py` - Problem data handling
  - `gemini_api.py` - Integration with Google's Gemini AI
  - `Easy_leetcode_problem (1).csv` - LeetCode problem dataset

## Future Enhancements

- User authentication and progress tracking
- Peer matching for collaborative learning
- Expanded problem set with more categories
- Personalized learning paths based on skill tree

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/89c322b5-4a14-40ed-babe-9551b5b7b811) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/89c322b5-4a14-40ed-babe-9551b5b7b811) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
