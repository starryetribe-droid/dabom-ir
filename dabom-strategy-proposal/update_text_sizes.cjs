const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let original = fs.readFileSync(filePath, 'utf8');
    let content = original;

    content = content.replace(/text-\[10px\]/g, 'text-[16px]');
    content = content.replace(/text-\[11px\]/g, 'text-[16px]');
    content = content.replace(/text-\[12px\]/g, 'text-[16px]');
    content = content.replace(/text-\[12\.5px\]/g, 'text-[16px]');
    content = content.replace(/text-\[13px\]/g, 'text-[16px]');
    content = content.replace(/text-\[14px\]/g, 'text-[16px]');
    content = content.replace(/text-\[15px\]/g, 'text-[16px]');
    content = content.replace(/text-xs/g, 'text-[16px]');
    content = content.replace(/text-sm/g, 'text-[16px]');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated font sizes in:', file);
    }
}
