const fs = require('fs');
const path = require('path');

const files = [
    'components/CategorySection.tsx',
    'app/sitemap.ts',
    'app/page.tsx',
    'components/Hero.tsx',
    'app/ilanlar/page.tsx',
    'components/FilterSidebar.tsx',
    'app/ilanlar/[id]/page.tsx',
    'app/admin/login/page.tsx',
    'app/admin/layout.tsx',
    'app/admin/listings/page.tsx',
    'app/admin/dashboard/page.tsx',
    'app/admin/listings/[id]/edit/page.tsx',
    'app/admin/listings/create/page.tsx'
];

files.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        let original = content;

        // Fix the deeply nested wrong replacements
        // e.g. ``${process.env.NEXT_PUBLIC_API_URL || `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}`}`
        // Replace with: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}`
        const wrongPattern = /``\$\{process\.env\.NEXT_PUBLIC_API_URL \|\| `\$\{process\.env\.NEXT_PUBLIC_API_URL \|\| 'http:\/\/localhost:3001'\}`\}`/g;
        content = content.replace(wrongPattern, "`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}`");

        const wrongPattern2 = /`\$\{process\.env\.NEXT_PUBLIC_API_URL \|\| 'http:\/\/localhost:3001'\}`/g;
        content = content.replace(wrongPattern2, "${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}");

        // Revert things that look like: || '${process.env...}' to || 'http://localhost:3001'
        content = content.replace(/\|\| '\$\{process\.env\.NEXT_PUBLIC_API_URL\}'/g, "|| 'http://localhost:3001'");

        // Specifically for `const API_URL = ...;` statements
        // We want them to be exactly: const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
        content = content.replace(/const API_URL = .*;/g, "const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';");

        // Standardize all fetch calls to consistently use template literals properly without nested templates
        // If it looks like fetch(`${process.env.../path`) or fetch('something' + ...) just enforce standard
        // Replace: fetch(`${process...` or fetch(`something...` with correct backtick usage
        content = content.replace(/fetch\([^`]+`\$\{process\.env\.NEXT_PUBLIC_API_URL \|\| 'http:\/\/localhost:3001'\}([^`]+)`,/g, "fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}$1`,");

        // Also check for trailing quotes or double backticks
        content = content.replace(/\`\`/g, "`");

        if (content !== original) {
            fs.writeFileSync(file, content);
            console.log('Cleaned up syntax in', file);
        }
    }
});
