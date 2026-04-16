# Eva's LinkedIn Post Generator

Type an idea. Get a LinkedIn post that sounds exactly like you.

---

## How to Deploy on Vercel (Step by Step)

### Step 1 — Get Your Anthropic API Key (5 mins)

1. Go to **console.anthropic.com**
2. Sign up or log in
3. Click **"API Keys"** in the left menu
4. Click **"Create Key"**, give it a name (e.g. "Eva LinkedIn App")
5. Copy the key — it starts with `sk-ant-...`
6. Keep it safe, you'll need it in Step 3

> Anthropic gives you free credits to start. For personal use, this costs almost nothing.

---

### Step 2 — Deploy to Vercel

**Option A: From GitHub (Recommended)**
1. Upload this folder to a GitHub repository (github.com → New repository → upload files)
2. Go to **vercel.com** and sign up/log in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel will auto-detect it's a Next.js app
6. Click **"Deploy"** — don't add environment variables yet

**Option B: Vercel CLI**
1. Install: `npm i -g vercel`
2. Run `vercel` inside this folder
3. Follow the prompts

---

### Step 3 — Add Your API Key to Vercel

1. Go to your project on **vercel.com**
2. Click **"Settings"** → **"Environment Variables"**
3. Click **"Add New"**
4. Name: `ANTHROPIC_API_KEY`
5. Value: paste your key from Step 1
6. Click **"Save"**
7. Go to **"Deployments"** → click **"Redeploy"** on your latest deployment

---

### Step 4 — Open Your App

Your app is now live at `your-project-name.vercel.app`

Open it, type an idea, click Generate. Done.

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your API key to .env.local
npm run dev
```

Open http://localhost:3000

---

## Updating Your Brand Voice

Eva's brand voice is baked into the file:
`app/api/generate/route.js`

Look for the `EVA_BRAND_VOICE` constant near the top. You can edit it anytime to update how the app writes — add new themes, new data points, new signature phrases.

After editing, just redeploy on Vercel (it auto-deploys if connected to GitHub).
