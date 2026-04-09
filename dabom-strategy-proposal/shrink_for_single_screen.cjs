const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Reduce vertical margins
    content = content.replace(/mb-10/g, 'mb-5');
    content = content.replace(/mb-8/g, 'mb-4');
    content = content.replace(/mt-10/g, 'mt-5');
    content = content.replace(/mt-8/g, 'mt-4');
    
    // Reduce grid gaps
    content = content.replace(/gap-8/g, 'gap-5');
    content = content.replace(/gap-6/g, 'gap-4');
    
    // Reduce massive padding
    content = content.replace(/p-8/g, 'p-6');
    content = content.replace(/p-6 flex/g, 'p-4 flex');
    content = content.replace(/py-6/g, 'py-2');
    
    // Adjust text sizes slightly
    content = content.replace(/text-\[20px\]/g, 'text-[18px]');
    content = content.replace(/text-\[22px\]/g, 'text-[19px]');

    // Adjust specific fixed heights that cause overflow
    content = content.replace(/h-\[380px\]/g, 'h-[320px]');
    content = content.replace(/h-\[400px\]/g, 'h-[340px]');
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Processed:', file);
    }
}
