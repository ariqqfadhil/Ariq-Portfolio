# Ariq.dev - Portfolio Website

Portfolio website pribadi Muhammad Ariq Fadhil yang dibuat dengan TypeScript, React, Tailwind CSS, dan Webpack.

## Features

- Modern & colorful design dengan tema fun dan happy
- Dark mode toggle
- Fully responsive untuk semua device
- Smooth animations & transitions
- Optimized production build
- Fast loading dengan Webpack optimization

## Tech Stack

- **React 19** - UI Library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v3** - Utility-first CSS framework
- **Webpack 5** - Module bundler
- **PostCSS** - CSS processing
- **Poppins Font** - Google Fonts

## Color Palette

- Pink: `#F075AE`
- Yellow: `#F7DB91`
- Cream: `#FFFDCE`
- Green: `#9BC264`

## Installation

1. Clone repository:
```bash
git clone https://github.com/ariqqfadhil/ariq-portfolio.git
cd ariq-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run start
```

4. Open browser ke `http://localhost:3000`

## Build for Production
```bash
npm run build
```

Production files akan tersimpan di folder `dist/`

## Project Structure
```
ariq-portfolio/
├── src/
│   ├── components/       # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   └── index.ts      # Data configuration
│   ├── App.tsx           # Main app component
│   ├── index.tsx         # Entry point
│   ├── index.html        # HTML template
│   └── styles.css        # Global styles
├── webpack.config.js     # Webpack configuration
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies & scripts
```

## Available Scripts

- `npm run start` - Run development server
- `npm run build` - Build for production

## Deployment

Website ini bisa di-deploy ke berbagai platform:

### Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Netlify
1. Drag & drop folder `dist/` ke [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Run: `npm run deploy`

## Author

**Muhammad Ariq Fadhil**

- GitHub: [@ariqqfadhil](https://github.com/ariqqfadhil)
- LinkedIn: [Muhammad Ariq Fadhil](https://www.linkedin.com/in/muhammad-ariq-fadhil-737312339/)
- Instagram: [@ariqqfadhil](https://www.instagram.com/ariqqfadhil)
- Email: worklifeariqfadhil@gmail.com

## License

This project is open source and available under the MIT License.

---

Built by Ariq Fadhil