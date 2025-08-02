# React Vite App

A React project built with Vite, TypeScript, ESLint, and Prettier.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for fast development and building
- **ESLint** with React and TypeScript rules
- **Prettier** for code formatting
- **Pure CSS** (no Tailwind or other CSS frameworks)

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building

Build the project for production:

```bash
npm run build
```

### Code Quality

#### Linting

Check for linting issues:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

#### Formatting

Format all files with Prettier:

```bash
npm run format
```

Check if files are properly formatted:

```bash
npm run format:check
```

#### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
react-vite-app/
├── src/
│   ├── App.tsx          # Main App component
│   ├── App.css          # App styles
│   ├── main.tsx         # App entry point
│   ├── index.css        # Global styles
│   └── vite-env.d.ts    # Vite type definitions
├── public/              # Static assets
├── eslint.config.js     # ESLint configuration
├── .prettierrc         # Prettier configuration
├── .prettierignore     # Prettier ignore rules
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── package.json        # Project dependencies and scripts
```

## Code Style

This project uses:

- **ESLint** with React and TypeScript rules
- **Prettier** for consistent code formatting
- **Single quotes** for strings
- **Semicolons** at the end of statements
- **2 spaces** for indentation
- **80 characters** line length limit
