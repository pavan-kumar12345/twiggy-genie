import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const archive='data/twiggy_genie_v1.zip';
if(!fs.existsSync(archive)){console.error(`Missing ${archive}. Download the brief's dataset ZIP and place it there.`);process.exit(1)}
fs.mkdirSync('data/unpacked',{recursive:true});
execFileSync('unzip',['-o',archive,'-d','data/unpacked'],{stdio:'inherit'});
function walk(p:string):string[]{return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)])}
for(const f of walk('data/unpacked')) console.log(f,fs.statSync(f).size,'bytes');
