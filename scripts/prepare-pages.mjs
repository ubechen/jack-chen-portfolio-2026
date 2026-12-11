import {copyFile, writeFile, rm} from 'node:fs/promises';
// Standalone test host only. Never attach the personal domain here.
await copyFile('dist/index.html', 'dist/404.html');
await writeFile('dist/.nojekyll', '');
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
await rm('dist/CNAME', {force:true});
