SIGN Mutah HQ - public team dashboard for Vercel

WHAT'S HERE
  index.html     The dashboard page
  api/data.js    Saves changes to an Upstash Redis database (free tier)
  vercel.json    Asks search engines not to list the site

DEPLOY (all free, about 15 minutes)
  1. github.com > New repository > name it "sign-hq" > Private > Create.
     Click "uploading an existing file" and drag in index.html, vercel.json
     and the api folder. Commit.
  2. vercel.com > Sign up with GitHub > Add New > Project > Import "sign-hq" > Deploy.
     (Framework preset: Other. No build settings needed.)
  3. In the project: Storage > Create Database > Upstash for Redis > free plan >
     connect it to this project (all environments).
  4. Deployments > the latest one > ... > Redeploy, so the function sees the database.
  5. Open your-project.vercel.app, change one task, reload, check it stayed.

BACKUPS AND UNDO
  Every change also saves a copy in the Redis list "sign:backups" (last 300 kept).
  To restore: open the database in Upstash (Storage > your database > Open in Upstash),
  Data Browser > copy the backup you want > paste it as the value of key "sign:data".

NOTES
  Anyone with the link can view and edit. Share it only with the team.
  Your Leader tab and President's Desk stay private on Claude; they are not in these files.
