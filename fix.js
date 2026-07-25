const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.js')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(process.cwd(), 'app'));
files.forEach(f => {
    const original = fs.readFileSync(f, 'utf8');
    let content = original;
    content = content.replace(/from '(\.\.\/)+lib\//g, "from '@/lib/");
    content = content.replace(/from '(\.\.\/)+models/g, "from '@/models");
    content = content.replace(/from '(\.\.\/)+components\//g, "from '@/components/");
    if (content !== original) {
        console.log('Fixed', f);
        fs.writeFileSync(f, content, 'utf8');
    }
});
