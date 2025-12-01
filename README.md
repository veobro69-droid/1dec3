# Business Nesta - Website Deployment Guide

This project is a React application built with Vite. It is fully optimized and ready for deployment on **Render**.

## 🚀 How to Deploy on Render

Follow these exact steps to deploy your website perfectly.

### 1. Push to GitHub
Make sure your latest code is pushed to a GitHub repository.
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Create a Static Site on Render
1. Log in to your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** and select **Static Site**.
3. Connect your GitHub account and select the repository you just pushed.

### 3. Configure Build Settings
Render will ask for build settings. Use the following **exact** values:

| Setting | Value |
| :--- | :--- |
| **Name** | `business-nesta` (or your preferred name) |
| **Branch** | `main` |
| **Root Directory** | `.` (leave empty or use dot) |
| **Build Command** | `npm run build` |
| **Publish Directory** | `dist` |

### 4. Setup Rewrite Rules (Critical for React)
Since this is a Single Page Application (SPA) using React Router (if you add routing later) or just for safety, you need to tell Render to redirect all traffic to `index.html`.

1. After creating the site, go to the **Redirects/Rewrites** tab in your Render dashboard.
2. Add a new rule:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`

### 5. Deploy
Click **Create Static Site**. Render will start building your project.
- It will run `npm install`
- It will run `npm run build`
- It will publish the `dist` folder.

Once the build finishes, you will see a green "Live" badge and your URL (e.g., `https://business-nesta.onrender.com`).

## 🛠 Local Development
To run the project locally before deploying:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production (to test if build works):
   ```bash
   npm run build
   ```
