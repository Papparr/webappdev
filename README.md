# Test Website - React Codebase

A modern, responsive website built with React using CDN-based setup (no build tools required).

## Project Structure

```
test-website/
├── index.html          # Main HTML entry point
├── README.md          # Project documentation
├── .gitignore         # Git ignore rules
│
└── src/               # Source code directory
    ├── main.js        # Application entry point
    │
    ├── components/    # React components
    │   ├── App.js
    │   ├── Navigation.js
    │   ├── Hero.js
    │   ├── About.js
    │   ├── FeatureCard.js
    │   ├── ContactForm.js
    │   └── Footer.js
    │
    ├── utils/         # Utility functions and configuration
    │   ├── config.js  # EmailJS configuration
    │   └── helpers.js # Helper functions
    │
    └── styles/        # Stylesheets
        └── style.css
```

## Features

- **React Components**: Modular, reusable component architecture
- **Responsive Design**: Works on all devices
- **Email Integration**: Contact form with EmailJS
- **Smooth Animations**: Scroll-triggered animations using Intersection Observer
- **Modern UI**: Dark theme with red accents

## Setup

### Quick Start (No Installation)

This project uses React via CDN, so you can:

1. Open `index.html` in your web browser
2. That's it! The website should work immediately

### Development Server

For a better development experience with live reloading:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the dev server:**
   
   **Option 1:** Use the helper script (recommended for Windows)
   ```bash
   .\start.bat
   ```
   or
   ```powershell
   .\start.ps1
   ```
   
   **Option 2:** Use npm directly (if execution policy allows)
   ```bash
   npm start
   ```
   
   **Option 3:** Use full path to npm (if npm not in PATH)
   ```powershell
   & "C:\Program Files\nodejs\npm.cmd" start
   ```

3. **Open your browser:**
   - Navigate to `http://localhost:3000`

**Note:** If you get PowerShell execution policy errors, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Technologies Used

- **React 18** (via CDN)
- **Babel Standalone** (for JSX transformation)
- **EmailJS** (for contact form functionality)
- **Vanilla CSS** (for styling)

## Development

Since this uses CDN-based React, you can edit the files directly:

- Edit components in `src/components/`
- Modify styles in `src/styles/style.css`
- Update configuration in `src/utils/config.js`

## Future Improvements

For production use, consider:
- Installing Node.js and using a build tool (Vite, Create React App)
- Setting up proper module bundling
- Adding TypeScript for type safety
- Implementing a proper state management solution if needed

## License

© 2026 Michael P. All rights reserved.
