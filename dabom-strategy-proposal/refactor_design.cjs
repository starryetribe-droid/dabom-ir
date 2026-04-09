const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let original = fs.readFileSync(filePath, 'utf8');
    let c = original;

    // 1. Uniform Headers & Colors
    c = c.replace(/<FadeIn>[\s\n]*<div className="flex items-center gap-3/g, '<FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">\n                    <div className="flex items-center gap-3');

    // Remove `mt-4` on FadeIn if it exists, or just ensure padding on outer container
    c = c.replace(/<FadeIn className="shrink-0 mb-8 mt-4"/g, '<FadeIn className="h-[200px] shrink-0 flex flex-col justify-center"');

    // Force ALL badges to blue-600
    c = c.replace(/<span className="bg-[a-z]+-[0-9]+ text-white/g, '<span className="bg-blue-600 text-white');
    
    // Force ALL underline emphasis to blue-600
    c = c.replace(/<span className="text-[a-z]+-[0-9]+ underline/g, '<span className="text-blue-600 underline');
    
    // If H2 apple-title exists, make sure it has mb-0 since P tag handles spacing, OR we keep mb-8 but remove mb-10 in P tag?
    // Let's just fix the container spacing by keeping `mb-0` on h2 and `mt-4` on P tag.
    c = c.replace(/<h2 className="apple-title([^"]*)"([^>]*)mb-[0-9]+([^>]*)>/g, '<h2 className="apple-title$1"$2mb-0$3>');
    c = c.replace(/<p className="text-gray-500 text-\[20px\] font-medium mb-[0-9]+">/g, '<p className="text-gray-500 text-[20px] font-medium mt-4">');

    // 2. Remove Left Border Card designs
    c = c.replace(/<div className="absolute top-0 left-0 w-2 h-full bg-[^"]+"><\/div>/g, '');
    c = c.replace(/border-[lt]-8 border-[a-z]+-[0-9]+/g, '');
    c = c.replace(/border-[lt]-4 border-[a-z]+-[0-9]+/g, '');

    // 3. Unify tacky multiple colors into a blue/gray professional palette
    const colorsToReplace = ['purple', 'indigo', 'green', 'emerald', 'teal', 'cyan', 'pink', 'rose', 'orange', 'amber', 'yellow', 'red'];
    for (const color of colorsToReplace) {
        const regexDark = new RegExp(`text-${color}-(600|700|800|500)`, 'g');
        c = c.replace(regexDark, 'text-blue-600');
        
        const regexBgDark = new RegExp(`bg-${color}-(500|600|700)`, 'g');
        c = c.replace(regexBgDark, 'bg-blue-600');
        
        const regexLight = new RegExp(`bg-${color}-(50|100)`, 'g');
        c = c.replace(regexLight, 'bg-gray-50');
        
        const regexBorder = new RegExp(`border-${color}-(200|300|400|500)`, 'g');
        c = c.replace(regexBorder, 'border-blue-200');

        const regexShadow = new RegExp(`shadow-${color}-(200|300|400)`, 'g');
        c = c.replace(regexShadow, 'shadow-blue-200');
    }

    if (c !== original) {
        fs.writeFileSync(filePath, c, 'utf8');
        console.log('Processed:', file);
    }
}
