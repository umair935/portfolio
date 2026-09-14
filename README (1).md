# Umair Aslam — Portfolio

A single-page portfolio site. No build step, no npm install — just HTML, CSS, and JS.
That means Vercel can deploy it in about 30 seconds with zero configuration.

## Files
- `index.html` — all page content and sections
- `style.css` — all styling, colors, animations
- `script.js` — typewriter effect, scroll animations, mobile menu, contact form
- `assets/Umair_Aslam_CV.pdf` — your resume (linked to the "Download Résumé" buttons)

## How to deploy (GitHub + Vercel)

### Step 1 — Put this folder on GitHub
1. Go to github.com and log in (create a free account if you don't have one).
2. Click the **+** icon top-right → **New repository**.
3. Name it something like `portfolio`, keep it **Public**, click **Create repository**.
4. On the next page, click **uploading an existing file**.
5. Drag all the files from this folder (`index.html`, `style.css`, `script.js`, and the `assets` folder) into the upload box.
6. Click **Commit changes**.

### Step 2 — Deploy on Vercel
1. Go to vercel.com and click **Sign Up** → choose **Continue with GitHub**.
2. Once logged in, click **Add New** → **Project**.
3. Find your `portfolio` repository in the list and click **Import**.
4. Vercel will detect it's a static site automatically. Don't change any settings.
5. Click **Deploy**.
6. Wait ~20 seconds. You'll get a link like `https://portfolio-yourname.vercel.app`.

That link is what you put on your CV, LinkedIn, and internship applications.

### Making updates later
1. Edit the file (or ask Claude to edit it for you).
2. On GitHub, open the file you changed → click the pencil (edit) icon → paste the new
   content → **Commit changes**.
3. Vercel automatically redeploys within a minute. No extra steps needed.

## Things you may want to personalize further
- **Custom domain**: In Vercel project settings → Domains, you can attach something like
  `umairaslam.dev` if you buy one later (optional, the free `.vercel.app` link is
  perfectly professional on its own).
- **Contact form**: Right now the form opens the visitor's email app pre-filled with
  their message (works with zero setup). If you want messages delivered straight to
  your inbox without that step, connect a free service like Formspree or EmailJS —
  ask Claude to wire it up if you want that later.
- **Certifications section**: Currently shows your practical skill areas. Add real
  badges/links here as you earn official certifications (e.g. CCNA).
- **Project links**: The GitHub link under "Task Manager App" points to your GitHub
  profile — update it to the exact repo URL once that project is pushed.
