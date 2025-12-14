# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript application using Vite as the build tool. The project is a minimal template for learning and building React applications with modern tooling.

## Common Commands

- **Start development server**: `npm run dev` - Launches Vite dev server with HMR
- **Build for production**: `npm run build` - Runs TypeScript type checking followed by Vite build
- **Lint code**: `npm run lint` - Runs ESLint on all TypeScript files
- **Preview production build**: `npm run preview` - Previews the built output locally

## Architecture & Key Files

### Entry Point
- **src/main.tsx** - Application entry point that renders the App component to the DOM
- **src/App.tsx** - Root React component

### Configuration Files
- **vite.config.ts** - Vite configuration with React plugin enabled
- **tsconfig.app.json** - TypeScript configuration for the application (strict mode enabled)
- **eslint.config.js** - ESLint configuration using flat config format with React Hooks and Refresh plugins

## Development Notes

- **TypeScript Strictness**: The project has strict TypeScript checking enabled (`strict: true`) along with additional checks for unused locals/parameters and no unchecked side effect imports
- **React Version**: Uses React 19.2.0 with React DOM 19.2.0
- **Hot Module Replacement (HMR)**: React Fast Refresh is configured via `@vitejs/plugin-react` for fast development experience
- **ESLint**: Uses the flat config format with recommended TypeScript ESLint rules, React Hooks linting, and React Refresh rules. The config ignores the `dist` directory
- **React Compiler**: Not enabled by default due to performance impact on dev/build - can be added if needed