hello world!

# TaskFlow

TaskFlow is a modern, full-stack task management application designed to boost productivity with a sleek, dark-themed UI and AI-powered insights. Built with Next.js, FastAPI, and OpenAI.


## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- OpenAI API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/taskflow.git
   cd taskflow
   ```

2. **Backend Setup**
   ```bash
   cd backend
   
   # Create virtual environment (optional but recommended)
   python -m venv venv
   # Windows: venv\Scripts\activate
   # Mac/Linux: source venv/bin/activate
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Configure Environment
   # Create a .env file in /backend with the following:
   # DATABASE_URL=sqlite:///./taskflow.db
   # SECRET_KEY=your_secret_key
   # ALGORITHM=HS256
   # OPENAI_API_KEY=your_openai_api_key
   
   # Run Server
   uvicorn app.main:app --reload
   ```
   The backend will start at `http://localhost:8000`.

3. **Frontend Setup**
   ```bash
   cd ../frontend
   
   # Install dependencies
   npm install
   
   # Configure Environment
   # Create a .env.local file in /frontend with:
   # NEXT_PUBLIC_API_URL=http://localhost:8000
   
   # Run Development Server
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## Usage

1. **Sign Up**: Register a new account on the Signup page.
2. **Dashboard**: View your task overview and generate AI summaries.
3. **Tasks**: Go to the Tasks page to add, edit, or delete tasks. Use the filters to organize your view.
4. **AI Summary**: On the Dashboard, click "Generate Summary" to get an analysis of your weekly performance (requires valid OpenAI API Key).

