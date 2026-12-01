# Scholarship Management System with AI-Based Dropout Prediction

A full-stack web-based scholarship management system designed to simplify scholarship administration and student data management, with an integrated machine learning component for predicting student dropout risk. The system uses student data to estimate dropout risk levels and generate recommendations that can help identify students who may need additional support.

## Project Structure

```text
Scholarship-Portal/
├── Backend/
│   ├── config/          # Cloudinary configuration
│   ├── middleware/      # File upload middleware (Multer + Cloudinary)
│   ├── model/           # Pre-trained ML model & feature list (.pkl)
│   ├── routes/          # Express API routes (auth, profile, scholarships, provider, institution, documents)
│   ├── scripts/         # Database migration scripts
│   ├── utils/           # Scholarship recommendation engine
│   ├── db.js            # PostgreSQL connection pool
│   ├── index.js         # Express server entry point (port 3000)
│   ├── ml_service.py    # Flask ML prediction service (port 5000)
│   ├── neon_queries.sql # Core PostgreSQL table definitions
│   ├── package.json
│   ├── requirements.txt
│   └── .env.example     # Environment variable template
├── Frontend/
│   ├── public/          # Static assets
│   ├── src/             # React components and pages
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **Python 3.9+** and **pip** (for the ML service)
- **PostgreSQL** database (e.g., [Neon](https://neon.tech/) or local PostgreSQL)
- **Cloudinary** account (for uploading and serving verification documents)

## Installation

### 1. Backend (Node.js API)
```bash
cd Backend
npm install
```

### 2. ML Service (Python Flask)
```bash
cd Backend
pip install -r requirements.txt
```

### 3. Frontend (React + Vite)
```bash
cd Frontend
npm install
```

## Environment Configuration

> **Important:** This public repository does not include any pre-configured database or media storage credentials. To run the complete application, you **must** set up and configure your own **PostgreSQL database** (such as a local PostgreSQL instance or your own [Neon](https://neon.tech/) project) and your own **Cloudinary** account credentials.

Create a `Backend/.env` file by copying the template:

```bash
cp Backend/.env.example Backend/.env
```

Update `Backend/.env` with your own credentials:

```env
DATABASE_URL=postgresql://username:password@your-postgres-host/dbname?sslmode=require
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

If required environment variables are missing, the backend server will still start gracefully and log a clear configuration error explaining which variables need to be set in `Backend/.env`, while database and upload endpoints will report configuration errors until configured.

> **Note:** Never commit `Backend/.env` or any file containing real credentials to version control.

## Database Setup

Initialize your PostgreSQL database tables using `Backend/neon_queries.sql` and the migration scripts in `Backend/` as needed for your environment (for example `init_institution_db.js`, `scholarship_migration.js`, `dropout_migration.js`, and `provider_migration.js`).

## Running the Application

Start each service in its own terminal:

1. **Start the Express Backend API** (listens on `http://localhost:3000`):
   ```bash
   cd Backend
   node index.js
   ```

2. **Start the Python ML Prediction Service** (listens on `http://localhost:5000`):
   ```bash
   cd Backend
   python ml_service.py
   ```

3. **Start the Frontend Development Server**:
   ```bash
   cd Frontend
   npm run dev
   ```

## Available Frontend Scripts

Inside `Frontend/`:
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build
