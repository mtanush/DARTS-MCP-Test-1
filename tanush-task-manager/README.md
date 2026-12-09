# DARTS MCP Test 1

A clean, responsive, dependency-free Task Manager built with vanilla HTML, CSS, and JavaScript. Task data is persisted in the browser using `localStorage`.

## Features
- Add new tasks (via button click or Enter key)
- Automatically trim leading/trailing whitespace and prevent empty/blank tasks
- Mark tasks complete/incomplete with immediate visual strikethrough/dimmed styling
- Delete individual tasks
- Persist tasks and their completion state in browser `localStorage`
- Gracefully recover from missing or corrupted `localStorage` data
- Fully responsive layout for mobile and desktop screens

## Running Locally

1. **Option 1: Direct File Open**
   - Open `index.html` directly in any modern web browser (e.g. double-click the file, or drag it into a browser tab).

2. **Option 2: Using a Local HTTP Server**
   - Using Python 3:
     ```bash
     python3 -m http.server 8000
     ```
     Then open [http://localhost:8000](http://localhost:8000) in your browser.
   - Or using Node/npx:
     ```bash
     npx serve .
     ```

No build step or third-party runtime dependencies are required.

## Testing

Automated unit tests use the built-in Node.js test runner:
```bash
npm test
```

