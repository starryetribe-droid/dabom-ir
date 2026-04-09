const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, i) => {
        if (line.match(/text-(white|gray-100|gray-200)/)) {
            // check for missing dark background on the same line
            if (!line.match(/bg-(gray-800|gray-900|emerald-500|indigo-600|orange-500|blue-500|sky-500|teal-500|yellow-500|red-500|purple-500|green-|blue-|sky-|indigo-|gray-7|gray-8|gray-9|black)/)) {
                console.log(`[${file}:${i+1}] ${line.trim()}`);
            }
        }
    });
}
