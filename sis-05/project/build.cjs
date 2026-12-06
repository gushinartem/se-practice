const fs = require('node:fs');

for (const file of ['index.html', 'validation.js', 'availability.js', 'ui.js']) {
  fs.accessSync(file);
}

console.log('Static app files are present; no compilation is required.');
