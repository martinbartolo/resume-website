# Resume Website

A personal website for showcasing my resume and portfolio.

## About

This is the personal website for Martin Bartolo, featuring my professional experience and projects. The live site can be accessed at [martinbartolo.com](https://martinbartolo.com).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 26 (pinned in `.node-version`)
- [pnpm](https://pnpm.io/installation) 12 (pinned in `packageManager`; pnpm switches to it automatically)

### Installation

1. Clone the repository

```bash
git clone [your-repo-url]
cd resume-website
```

2. Install dependencies

```bash
pnpm install
```

### Running the Application

#### Development Mode

To run the application in development mode with hot-reload:

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

#### Production Build

To create a production build:

```bash
pnpm build
```

To preview the production build locally:

```bash
pnpm preview
```

#### Linting and Type Checking

To check for linting issues:

```bash
pnpm lint
```

To automatically fix linting issues:

```bash
pnpm lint:fix
```

To run type checking:

```bash
pnpm typecheck
```

### Formatting

To format your code:

```bash
pnpm format:write
```

To check for formatting issues:

```bash
pnpm format:check
```
