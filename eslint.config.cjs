const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: ['node_modules/**', 'index.html', 'style.css', 'docs/**']
  },
  {
    files: ['script.js'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'script',
      globals: globals.browser
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-unused-vars': 'warn',
      'no-undef': 'error',
      eqeqeq: 'warn',
      curly: 'warn',
      semi: ['warn', 'always'],
      quotes: ['warn', 'single']
    }
  }
];