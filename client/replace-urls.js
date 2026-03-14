const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
    fs.readdirSync(dir).forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.next') {
                filelist = walkSync(filePath, filelist);
            }
        } else {
            if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
                filelist.push(filePath);
            }
        }
    });
    return filelist;
};

const files = walkSync('.');
let replacedFiles = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes('http://localhost:3001')) {
        // Replace hardcoded localhost string with process.env
        content = content.replace(/['"]?http:\/\/localhost:3001['"]?/g, "`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}`");
        fs.writeFileSync(file, content);
        console.log('Updated', file);
        replacedFiles++;
    }
});

console.log('Total files updated: ' + replacedFiles);
