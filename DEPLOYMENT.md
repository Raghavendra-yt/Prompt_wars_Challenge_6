# 🚀 AeroGuard AI — Deployment Guide

This guide walks you through deploying **AeroGuard AI** to the cloud for the **Google × Hack2skill "PromptWars" Challenge 6**.

---

## 🌟 Method 1: Deploy on Render.com (100% Free & Recommended)

Because AeroGuard AI runs an Express backend that serves both the API and the static React build (`dist/`), deploying to Render runs the **entire full-stack application on a single service**.

### Steps:
1. Fork or push this repository to your GitHub account:
   ```bash
   git push -u origin main
   ```
2. Log in to [Render.com](https://render.com/) (sign in with GitHub).
3. Click **New +** → **Web Service**.
4. Select your repository: `Prompt_wars_Challenge_6`.
5. Configure the deployment settings:
   * **Name**: `aeroguard-ai` (or your chosen name)
   * **Region**: Oregon (US West) or Singapore / Frankfurt
   * **Branch**: `main`
   * **Runtime**: `Node`
   * **Build Command**: `npm install && npm run build`
   * **Start Command**: `npm start`
   * **Plan**: `Free`
6. *(Optional)* Add Environment Variables under **Advanced**:
   * `NODE_ENV`: `production`
   * `PORT`: `10000`
   * `GEMINI_API_KEY`: *(Your Google AI Studio API Key from https://aistudio.google.com)*
7. Click **Create Web Service**.

Render will automatically run the build, start the Express server, initialize the SQLite3 database, and provide your live HTTPS URL (e.g. `https://aeroguard-ai.onrender.com`).

---

## ☁️ Method 2: Google Cloud Run (Google Cloud Native)

Deploying directly to **Google Cloud Run** showcases enterprise alignment for the Google Hackathon.

### Prerequisites:
* [Google Cloud SDK (gcloud CLI)](https://cloud.google.com/sdk/docs/install) installed and authenticated:
  ```bash
  gcloud auth login
  gcloud config set project <YOUR_GCP_PROJECT_ID>
  ```

### 1-Command Deployment:
AeroGuard AI includes a pre-configured multi-stage [Dockerfile](./Dockerfile). Run:
```bash
gcloud run deploy aeroguard-ai \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars="NODE_ENV=production"
```

Cloud Run will containerize the application, provision an autoscaling HTTPS endpoint, and return your live URL.

---

## ⚡ Method 3: Split Deployment (Vercel + Render)

If you prefer hosting the React frontend on Vercel's global CDN:

1. **Backend on Render**: Deploy the backend following Method 1, giving you an API URL like `https://aeroguard-backend.onrender.com`.
2. **Frontend on Vercel**:
   * Go to [Vercel](https://vercel.com/) → **Add New Project**.
   * Import your GitHub repository.
   * Framework Preset: `Vite`.
   * Add a `vercel.json` file in your root directory:
     ```json
     {
       "rewrites": [
         {
           "source": "/api/:path*",
           "destination": "https://aeroguard-backend.onrender.com/api/:path*"
         }
       ]
     }
     ```
   * Deploy!

---

## 🛡️ Pre-Flight Verification Checklist Before Submitting

Run the automated test suite locally to ensure 100% test passing:
```bash
npm test
```
* **Unit, Science & Logic Tests**: 36 / 36 Passing
* **Pressure, Concurrency & Security Tests**: 21 / 21 Passing
