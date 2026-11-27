# Trufat (ትሩፋት) website

Next.js 14 + TypeScript + Tailwind. Public site at `/`, password-protected admin at `/admin`.
Every "Get involved" submission is saved as a row in a Google Sheet (opens in Excel).

## 1. Google Sheet (one-time, ~5 min)
1. Create a Google Sheet. Rename the first tab to `Records`. In row 1 type: `Date, Name, Email, Phone, Type, Message`.
2. Google Cloud Console: create a project, enable **Google Sheets API**, create a **Service Account**, then Keys > Add key > JSON.
3. Share the Sheet with the service account email (Editor).
4. Copy the Sheet ID (the long part of the sheet URL).

## 2. Run locally
```
cp .env.example .env.local   # fill in values
npm install && npm run dev
```
Put your group photo at `public/hero.jpg`.

## 3. Deploy (Vercel, free)
Push to GitHub, import the repo at vercel.com, add the 5 variables from `.env.example`, deploy.
Or with Docker: `docker build -t trufat . && docker run -p 3000:3000 --env-file .env.local trufat`.
