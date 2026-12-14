const fs = require('fs');
let indexContent = fs.readFileSync('index.html', 'utf8');
indexContent = indexContent.replace(
  '<a href="#o-nama" class="px-3 py-2 rounded-lg hover:text-brand-600 hover:bg-gray-50 transition">O nama</a>',
  '<a href="#o-nama" class="px-3 py-2 rounded-lg hover:text-brand-600 hover:bg-gray-50 transition">O nama</a>\n                    <a href="#galerija" class="px-3 py-2 rounded-lg hover:text-brand-600 hover:bg-gray-50 transition">Galerija</a>'
);
fs.writeFileSync('index.html', indexContent, 'utf8');
console.log('Added Galerija to navbar successfully!');
