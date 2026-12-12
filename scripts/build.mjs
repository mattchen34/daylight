import fs from 'node:fs/promises';
import path from 'node:path';
import {build} from 'esbuild';
await fs.rm('dist',{recursive:true,force:true});
await fs.mkdir('dist/server',{recursive:true});
await fs.mkdir('dist/.openai',{recursive:true});
const assets={};
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.png':'image/png','.txt':'text/plain; charset=utf-8'};
async function walk(dir){for(const file of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,file.name);if(file.isDirectory())await walk(p);else assets['/'+path.relative('public',p)]={body:(await fs.readFile(p)).toString('base64'),type:mime[path.extname(p)]||'application/octet-stream'};}}
await walk('public');
await fs.mkdir('.sites-runtime',{recursive:true});
await fs.writeFile('.sites-runtime/assets.js','export default '+JSON.stringify(assets));
await build({entryPoints:['worker/index.js'],outfile:'dist/server/index.js',bundle:true,format:'esm',target:'es2022',platform:'browser',minify:true});
await fs.copyFile('.openai/hosting.json','dist/.openai/hosting.json');
console.log('Built Worker with '+Object.keys(assets).length+' bundled assets.');
