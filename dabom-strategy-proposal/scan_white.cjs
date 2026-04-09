const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

let out = '';
for (const file of files) {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
        if (line.includes('text-white')) {
            if (line.includes('bg-sky-50') || line.includes('bg-white') || line.includes('bg-yellow-50') || 
                line.includes('bg-blue-50 ') || line.includes('bg-gray-100') || line.includes('bg-gray-50') ||
                line.includes('from-white') || line.includes('to-white') || line.includes('from-gray-50') ||
                line.includes('bg-transparent')) {
                out += `[${file}:${i+1}] ${line.trim()}\n`;
            }
        }
    });
}
fs.writeFileSync('white_text_issues.txt', out);
console.log('Done scanning');
