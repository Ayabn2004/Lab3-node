
const fs = require('fs');
const args = process.argv.slice(2);


if (args.length === 0) {
  console.log('Usage examples:');
  console.log('  node exo4.js "Some text to save"');
  console.log('  node exo4.js destination.txt "Some text to save to destination"');
  process.exit(0);
}

if (args.length === 1) {
  
  const text = args[0];
  const dest = 'f.txt';
  fs.writeFile(dest, text, 'utf8', (err) => {
    if (err) return console.error("Erreur:", err);
    console.log("Le fichier a été sauvegardé:", dest);
   
    fs.readFile(dest, 'utf8', (err2, data) => {
      if (err2) return console.error("Erreur lecture:", err2);
      console.log(data);
    });
  });
} else {
 
  const dest = args[0];
  const text = args.slice(1).join(' ');
  fs.writeFile(dest, text, 'utf8', (err) => {
    if (err) return console.error("Erreur:", err);
    console.log("Le fichier a été sauvegardé:", dest);
    fs.readFile(dest, 'utf8', (err2, data) => {
      if (err2) return console.error("Erreur lecture:", err2);
      console.log(data);
    });
  });
}
