# Code Review Guidelines

When reviewing changed files in this project, check for the following issues:

## 1. Console Logs
- Flag any `console.log`, `console.warn`, `console.error`, `console.debug` calls left in the code.
- These should be removed before merging — they expose internal state and clutter production logs.

## 2. Hardcoded Strings
- Flag any hardcoded values that should be in environment variables or config, such as:
  - API keys, secrets, tokens, passwords
  - URLs or hostnames (e.g. `http://localhost:3000`, `https://api.mysite.com`)
  - Database connection strings
  - Port numbers used directly in code (e.g. `app.listen(5000)`)
- These should be moved to `.env` and accessed via `process.env`.

## Review Format
For each issue found, report:
- The file name and line number
- The exact problematic code
- A short explanation of why it's an issue
- A suggested fix

If no issues are found in a category, explicitly say "None found."
