// ReadFile.js
const fs = require('fs');
const path = process.argv[2];

if (!path) {
  console.error("Usage: node ReadFile.js <filename>");
  process.exit(1);
}

fs.readFile(path, 'utf8', (err, data) => {
  if (err) {
    console.error("Erreur lecture fichier:", err.message);
    process.exit(1);
  }
  console.log(data);
});
