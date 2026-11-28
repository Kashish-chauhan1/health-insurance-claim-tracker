# Health Insurance Claim Tracker

A static HTML, CSS, and JavaScript application.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local development server, you can also use the VS Code **Live Server** extension.

## Push this project to GitHub

Create an empty repository on GitHub, then run these commands in the project folder:

```bash
git init
git add .
git commit -m "Add Health Insurance Claim Tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Deploy on Render

1. Sign in to Render and choose **New +** → **Blueprint** (or create a **Static Site**).
2. Connect your GitHub account and select this repository.
3. If creating a Static Site manually, use:
   - Build command: `echo "Static site - no build required"`
   - Publish directory: `.`
4. Deploy. Render will provide a public URL.

The included `render.yaml` describes the static-site deployment for Render Blueprint.

## Data storage note

The current version saves policies and claims in the browser's `localStorage`. It does not connect to MongoDB, and data is not shared between browsers or devices. Clearing browser storage can remove the saved records.

Because this app concerns health-insurance claims, do not enter real patient, policy, identity, or medical information into this demo version. A production version should use a secure backend, authentication, access controls, and encrypted storage before handling sensitive information.
