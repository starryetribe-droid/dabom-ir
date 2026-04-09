const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let original = fs.readFileSync(filePath, 'utf8');
    let c = original;

    // Force outer container to NOT justify-center so the header locks to the TOP exactly
    c = c.replace(/className="max-w-\[1640px\] mx-auto px-10 w-full h-full flex flex-col justify-center py-[0-9]+/g, 'className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6');

    // Also inside section there's <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
    // To prevent the next element from taking the whole height if it's not flex-1, we should ensure the next element has flex-1!
    // But CSS flex handles flex-1 automatically if it's the only other child and has h-full.

    if (c !== original) {
        fs.writeFileSync(filePath, c, 'utf8');
        console.log('Fixed outer container for:', file);
    }
}
