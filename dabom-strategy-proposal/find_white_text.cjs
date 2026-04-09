const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Check for light background classes combined with text-white
    const lightBgs = ['bg-white', 'bg-gray-50', 'bg-gray-100', 'bg-gray-200', 'bg-sky-50', 'bg-blue-50', 'bg-emerald-50', 'bg-yellow-50', 'bg-orange-50'];
    
    const lines = content.split('\n');
    lines.forEach((line, i) => {
        if (line.includes('text-white')) {
            // See if the same element or a parent reasonably close has a bright bg
            // Just primitive check: does the line have text-white AND a light bg?
            for (const bg of lightBgs) {
                if (line.includes(bg)) {
                    console.log(`[${file}:${i+1}] Warning: text-white and ${bg} on same line -> ${line.trim()}`);
                }
            }
        }
    });
}
