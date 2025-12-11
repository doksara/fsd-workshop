# Vibeshop

A modern e-commerce application built with TanStack Router, React, and Supabase and a bit of vibes.

## Prerequisites

Before you begin, ensure you have the following installed:

### Node.js & pnpm

This project requires **pnpm** as the package manager. Install it using one of the following methods:

**Using Corepack (Recommended)**
```bash
corepack enable
corepack prepare pnpm@latest --activate
```

**Using Homebrew**
```bash
brew install pnpm
```

> **Note:** This project uses `pnpm-lock.yaml` and requires pnpm@9.5.0. Using `npm` or `yarn` may cause issues.

### Graphviz

Required for dependency graph visualization:

```bash
brew install graphviz
```

If you don't have Homebrew installed:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### FSD CLI

 

```bash
npm add -g @feature-sliced/cli
```

&nbsp;

> **⚠️ Important:** This project uses **Biome** for formatting and linting. To ensure Biome works correctly, **disable Prettier and ESLint extensions** in your IDE (VS Code, WebStorm, etc.). Having multiple formatters/linters active simultaneously can cause conflicts and unexpected behavior.

## Quick Start

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Available Commands

### Development
```bash
pnpm start        # Start development server
pnpm dev          # Start development server and FSD linter in watch mode
```

### Building
```bash
pnpm build        # Build for production
pnpm serve        # Preview production build
```

### Utilities
```bash
pnpm cruise       # Generate dependency graph
pnpm test         # Run tests
```

### Code Quality
```bash
pnpm lint         # Run linter
pnpm format       # Format code
pnpm check        # Run linter and formatter
```

### Global
```bash
fsd entities client --segments ui api    # Generate client slice in entities layer along with ui and api segments
fsd e client -s ui,api                   # Same as above but with shorter syntax
```