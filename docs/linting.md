# JavaScript linting with ESLint

## Chosen linter
For this project, ESLint was selected because the main client-side logic is implemented in JavaScript in the `script.js` file.

## Why ESLint
This project is a static website with browser-based JavaScript logic, so ESLint is an appropriate tool for checking JavaScript code quality.

## Configured rules
The following rules were enabled:
- eslint:recommended
- no-unused-vars
- no-undef
- eqeqeq
- curly
- semi
- quotes

## Linting results
After running ESLint on `script.js`, 22 warnings were found.

The most common issue was missing curly braces after `if` statements. There was also an inconsistent quote style warning.

## Fixed issues
Three representative issues that were fixed:
1. Missing curly braces after conditional `if` statements.
2. Inconsistent quote style in string literals.
3. Repeated style warnings across the JavaScript file resolved with automatic fixes.

## Final result
After running `npm run lint:fix`, the warnings were fixed automatically, and a repeated `npm run lint` execution produced no warnings or errors.