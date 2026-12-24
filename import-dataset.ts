// Implement exact field mapping after inspecting the README and JSON/CSV headers.
import fs from 'node:fs';
if(!fs.existsSync('data/unpacked')) throw new Error('Run npm run data:inspect first');
console.log('Dataset unpacked. Map the documented restaurant and dish fields into Prisma before importing.');
