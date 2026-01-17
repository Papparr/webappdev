# Project Structure

This document describes the organization of the React codebase.

## Directory Structure

```
test-website/
│
├── index.html                 # Main HTML entry point
├── README.md                  # Project documentation
├── .gitignore                # Git ignore file
├── PROJECT_STRUCTURE.md       # This file
│
└── src/                      # Source code directory
    │
    ├── main.js               # Application entry point
    │                         # - Initializes EmailJS
    │                         # - Renders the App component
    │
    ├── components/           # React components
    │   │
    │   ├── App.js           # Main application component
    │   │                    # - Composes all page sections
    │   │
    │   ├── Navigation.js    # Header navigation component
    │   │                    # - Logo and navigation links
    │   │                    # - Smooth scroll functionality
    │   │
    │   ├── Hero.js          # Hero section component
    │   │                    # - Welcome message
    │   │                    # - Call-to-action button
    │   │
    │   ├── About.js         # About section component
    │   │                    # - Displays feature cards
    │   │
    │   ├── FeatureCard.js   # Reusable feature card component
    │   │                    # - Animated on scroll
    │   │                    # - Uses Intersection Observer
    │   │
    │   ├── ContactForm.js   # Contact form component
    │   │                    # - Form state management
    │   │                    # - EmailJS integration
    │   │                    # - Success/error messages
    │   │
    │   └── Footer.js        # Footer component
    │                        # - Copyright information
    │
    ├── utils/               # Utility functions and configuration
    │   │
    │   ├── config.js        # Configuration file
    │   │                    # - EmailJS settings
    │   │                    # - EmailJS initialization
    │   │
    │   └── helpers.js       # Helper functions
    │                        # - Smooth scroll utility
    │                        # - Observer configuration
    │
    └── styles/              # Stylesheets
        │
        └── style.css        # Main stylesheet
                            # - Global styles
                            # - Component styles
                            # - Responsive design
                            # - Animations
```

## Component Hierarchy

```
App
├── Navigation
├── main
│   ├── Hero
│   ├── About
│   │   └── FeatureCard (×3)
│   └── ContactForm
└── Footer
```

## File Responsibilities

### Entry Point
- **index.html**: Loads React, ReactDOM, Babel, and EmailJS via CDN. Contains the root div.

### Main Application
- **src/main.js**: Application entry point that initializes services and renders the App component.

### Components
Each component is self-contained and follows React best practices:
- Functional components with hooks
- Props for data passing
- Separation of concerns

### Utilities
- **config.js**: Centralized configuration (EmailJS credentials)
- **helpers.js**: Reusable utility functions

### Styles
- **style.css**: All styling in one file (can be split later if needed)

## Data Flow

1. **User Interaction** → Component event handler
2. **State Update** → React re-renders component
3. **API Call** (if needed) → EmailJS service
4. **UI Update** → User feedback

## Adding New Features

1. **New Component**: Create in `src/components/`
2. **New Utility**: Add to `src/utils/`
3. **New Style**: Add to `src/styles/style.css` or create new CSS file
4. **Import and Use**: Import in parent component

## Best Practices

- ✅ Each component in its own file
- ✅ Reusable components (FeatureCard)
- ✅ Configuration separated from logic
- ✅ Helper functions extracted to utils
- ✅ Consistent naming (PascalCase for components)
- ✅ ES6 modules for code organization
