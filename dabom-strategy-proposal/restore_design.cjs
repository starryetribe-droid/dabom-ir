const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'components/sections');
const files = fs.readdirSync(dir).filter(f => f.startsWith('Slide') && f.endsWith('.tsx'));

for (const file of files) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Undo shrink_for_single_screen.cjs (doing it in exact reverse of what happened)
    // Wait, replacing 'mb-5' with 'mb-10' restores original mb-10s. original mb-5 didn't exist much (because I used mb-4 or mb-6 normally). Same for gap-5.
    content = content.replace(/mb-5/g, 'mb-10');
    content = content.replace(/mb-4/g, 'mb-8'); // careful, let's only do mb-4 in headers if we can.
    // Actually, headers are exactly recognizable:
    content = content.replace(/flex items-center gap-2 mb-1/g, 'flex items-center gap-3 mb-4'); // slide 12
    content = content.replace(/flex items-center gap-3 mb-2/g, 'flex items-center gap-3 mb-4'); // slide 12
    content = content.replace(/px-3 py-1 rounded-full text-\[14px\]/g, 'px-4 py-1.5 rounded-full text-[16px]'); // slide 12 badge
    content = content.replace(/text-\[18px\]/g, 'text-[20px]');
    content = content.replace(/text-\[19px\]/g, 'text-[22px]');
    content = content.replace(/py-2 relative z-10/g, 'py-6 relative z-10');
    content = content.replace(/gap-5/g, 'gap-8');
    content = content.replace(/gap-4/g, 'gap-6');
    content = content.replace(/p-6/g, 'p-8');
    content = content.replace(/mt-5/g, 'mt-10');
    content = content.replace(/mt-4/g, 'mt-8');

    // Undo Slide 12 manually shrunk spaces:
    content = content.replace(/gap-y-0/g, 'gap-y-4');
    content = content.replace(/px-6 py-2/g, 'p-6');

    // Make sure header <h2 ...> padding is mb-8:
    // Some h2 were mb-2, some mb-4. We will regex them.
    content = content.replace(/<h2 className="apple-title([^"]*)"([^>]*)mb-[0-9]+([^>]*)>/g, '<h2 className="apple-title$1"$2mb-8$3>');

    // Subtitle <p>:
    content = content.replace(/text-gray-500 text-\[20px\] font-medium mb-[0-9]+/g, 'text-gray-500 text-[20px] font-medium mb-10');

    // General fix for badge items if they got replaced wrong
    content = content.replace(/px-4 py-1\.5 rounded-full text-\[[0-9]+px\]/g, 'px-4 py-1.5 rounded-full text-[16px]');

    fs.writeFileSync(filePath, content, 'utf8');
}
