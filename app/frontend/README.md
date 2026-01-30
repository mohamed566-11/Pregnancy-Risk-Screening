# Pregnancy Risk Screening - Frontend

React-based frontend for the pregnancy risk screening application. Built with Vite for fast development and optimized production builds.

## Features

- Clean, medical-themed UI with pastel color palette
- Responsive grid layout (3 columns → 2 columns → 1 column)
- Individual colored cards for each input field
- Toggle buttons for binary Yes/No fields
- Real-time form validation
- Color-coded result display (green for Low Risk, red for High Risk)
- Medical disclaimer included

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file and update if needed:

```bash
copy .env.example .env
```

Edit `.env` to set your backend API URL:

```
VITE_API_URL=http://localhost:8000
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at: http://localhost:5173

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Project Structure

```
frontend/
├── public/
│   └── favicon.svg          # App favicon
├── src/
│   ├── components/
│   │   ├── InputCard.jsx    # Reusable input card component
│   │   ├── ResultCard.jsx   # Risk result display
│   │   ├── Disclaimer.jsx   # Medical disclaimer
│   │   └── index.js         # Component exports
│   ├── services/
│   │   └── api.js           # API communication layer
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables
├── .env.example             # Environment template
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variable in Vercel:
   - Go to Project Settings → Environment Variables
   - Add `VITE_API_URL` with your production backend URL

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub/GitLab/Bitbucket

2. Go to [vercel.com](https://vercel.com) and import your repository

3. Configure:
   - Framework Preset: **Vite**
   - Root Directory: **frontend** (if deploying from monorepo)
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. Add Environment Variable:
   - Name: `VITE_API_URL`
   - Value: Your production backend URL (e.g., `https://your-api.railway.app`)

5. Deploy!

### Important Notes for Deployment

- The `VITE_API_URL` environment variable **must** be set before building
- Vite bakes environment variables into the build at compile time
- If you change the API URL, you need to redeploy

## Input Fields

| Field | Color | Type | Range |
|-------|-------|------|-------|
| Age | Light Blue | Number | 10-60 |
| Systolic BP | Light Green | Number | 60-250 |
| Diastolic | Light Green | Number | 40-150 |
| Blood Sugar | Light Orange | Number | 1-20 |
| Body Temperature | Light Amber | Number | 35-42 |
| BMI | Light Purple | Number | 10-60 |
| Previous Complications | Light Pink | Toggle | Yes/No |
| Preexisting Diabetes | Light Red | Toggle | Yes/No |
| Gestational Diabetes | Light Red | Toggle | Yes/No |
| Mental Health | Light Yellow | Toggle | Yes/No |
| Heart Rate | Light Cyan | Number | 40-200 |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
