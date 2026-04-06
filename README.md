## Code documentation

The project uses JSDoc for documenting JavaScript code and generating HTML documentation.

### Documentation rules
All public functions in `script.js` should be documented using JSDoc comments.

Each documented function should include:
- a short description of its purpose;
- `@param` tags for all input parameters;
- `@returns` tag for the return value;
- additional notes when the function affects UI behavior or accessibility.

### Documentation generation
To generate documentation, run:

```bash
npm run docs
```

Generated files will be saved in:

```text
docs/jsdoc
```