# Research Opportunities Website

A beautiful, responsive web application for students to discover and explore research opportunities. Built with React, TypeScript, and Tailwind CSS, inspired by the University of San Diego's research page design.

## Features

- 🔍 **Search Functionality**: Full-text search across research opportunity descriptions
- 🏷️ **Category Filtering**: Filter opportunities by department/category
- 📱 **Responsive Design**: Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations**: Framer Motion animations for enhanced UX
- 🎨 **USD-Inspired Design**: Professional design matching USD's visual identity

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **XLSX** - Excel file parsing

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Process the Excel file to generate JSON data:
   ```bash
   npm run process-excel
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to `http://localhost:5173`

## Project Structure

```
group_4/
├── src/
│   ├── components/       # React components
│   ├── data/             # Data files and Excel processor
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── assets/           # Static assets (images)
│   ├── App.tsx           # Main app component
│   └── main.tsx          # Entry point
├── public/               # Public assets
├── student_research_opportunities.xlsx  # Source data
└── railway-deployment.md # Deployment instructions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run process-excel` - Convert Excel file to JSON

## Adding Images

Place research opportunity images in `public/images/` with filenames matching the opportunity ID:
- `opportunity-1.jpg`
- `opportunity-2.png`
- etc.

If an image is not found, a placeholder will be automatically generated.

## Updating Data

When you update `student_research_opportunities.xlsx`:

1. Run `npm run process-excel` to regenerate the JSON file
2. The changes will be reflected in the app after restarting the dev server

## Deployment

See [railway-deployment.md](./railway-deployment.md) for detailed Railway deployment instructions.

## Design System

### Colors
- **USD Blue**: `#003366`, `#0D4F8C`
- **USD Torero**: `#F7941D`
- **Grays**: Various shades for text and backgrounds

### Typography
- **Sans-serif**: Inter (headings, body text)
- **Serif**: Playfair Display (display headings)

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## License

This project is for educational purposes.

