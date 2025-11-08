// coreModule.js
// On importe le module fs (file system)
const fs = require('fs');

// On crée un fichier et on y écrit du texte
fs.writeFileSync('notes.txt', 'I live in Algeria');

console.log('Fichier notes.txt créé avec succès !');
