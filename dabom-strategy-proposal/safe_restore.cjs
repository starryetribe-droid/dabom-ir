const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let original = fs.readFileSync(filePath, 'utf8');
    let c = original;

    // Restore Wrapper
    c = c.replace(/py-[0-9]+ relative z-10/g, 'py-6 relative z-10');

    // Restore Header Elements
    c = c.replace(/flex items-center gap-[0-9]+ mb-[0-9]+/g, 'flex items-center gap-3 mb-4');
    c = c.replace(/px-[0-9]+ py-[0-9.]+ rounded-full text-\[[0-9]+px\] font-bold/g, 'px-4 py-1.5 rounded-full text-[16px] font-bold');
    
    // Restore Title
    c = c.replace(/<h2 className="apple-title([^"]*)"([^>]*)mb-[0-9]+([^>]*)>/g, '<h2 className="apple-title$1"$2mb-8$3>');

    // Restore Subtitle
    // text-[16px] or text-[18px] from my scripts over to text-[20px]
    c = c.replace(/<p className="text-gray-[56]00 text-\[[0-9]+px\] font-medium mb-[0-9]+"/g, '<p className="text-gray-500 text-[20px] font-medium mb-10"');

    // Reverse the gap shrinkage
    c = c.replace(/gap-5/g, 'gap-8');
    c = c.replace(/gap-4/g, 'gap-6');
    c = c.replace(/gap-[yp]-1/g, 'gap-y-4');
    c = c.replace(/gap-[yp]-0/g, 'gap-y-4');

    // Restore GlassCard P-8
    c = c.replace(/p-6 flex/g, 'p-8 flex');
    c = c.replace(/px-6 py-2/g, 'p-6'); // from slide12 timeline hack
    
    // Reverse my previous text large shrink (I shrunk text-[20px] -> 18px and text-[22px] -> 19px)
    c = c.replace(/text-\[18px\]/g, 'text-[20px]');
    c = c.replace(/text-\[19px\]/g, 'text-[22px]');

    if (c !== original) {
        fs.writeFileSync(filePath, c, 'utf8');
        console.log('Restored design system for:', file);
    }
}
