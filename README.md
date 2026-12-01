# BMS TECHS Website

Professional website for **BMS TECHS** – Building Digital Solutions. Empowering Businesses.

## Tech Stack
- React 18 + Vite
- Lucide React icons
- Pure CSS (no frameworks)

## Structure
```
bms-techs/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── WhyUs.jsx
│   │   ├── Projects.jsx
│   │   ├── TechStack.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Development
```bash
cd bms-techs
npm install
npm run dev
```

## Deploy to Vercel
1. Push this `bms-techs/` folder to its own GitHub repo
2. Import on Vercel → Root Directory: `./` → Framework: Vite
3. Deploy

## Update Before Launch
- [ ] Update email in `Contact.jsx` (search `bmstechs@gmail.com`)
- [ ] Update WhatsApp number in `Contact.jsx`
- [ ] Update portfolio URL if different from `salim-mwamkoba.vercel.app`
- [ ] Add real project screenshots (optional)
- [ ] Add Google Analytics (optional)
