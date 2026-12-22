import {copyFile, writeFile, rm, readdir, mkdir} from 'node:fs/promises';
import path from 'node:path';
// Keep the SSG .html routes and also serve /route/ without relying on the SPA 404.
async function listHtml(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const file=path.join(dir,e.name);if(e.isDirectory())out.push(...await listHtml(file));else if(e.name.endsWith('.html')&&!['index.html','404.html'].includes(e.name))out.push(file);}return out;}
for(const file of await listHtml('dist')){const directory=file.slice(0,-5);await mkdir(directory,{recursive:true});await copyFile(file,path.join(directory,'index.html'));}
// The standalone moderation page has no analytics or access to server credentials.
await copyFile('src/lib/community-config.json', 'dist/admin/config.json');
await copyFile('dist/index.html', 'dist/404.html');
await writeFile('dist/.nojekyll', '');
await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
await rm('dist/CNAME', {force:true});
