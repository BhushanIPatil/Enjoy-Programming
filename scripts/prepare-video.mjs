import fs from 'node:fs';
import crypto from 'node:crypto';
const source='videos/how-google-pay-transfers-money-in-seconds/voiceover.m4a';
const destination='.cache/public/google-pay/voiceover.m4a';
fs.mkdirSync('.cache/public/google-pay',{recursive:true});
fs.copyFileSync(source,destination);
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
if(hash(source)!==hash(destination))throw new Error('Audio serving copy mismatch');
console.log('Original narration copied byte-for-byte for local serving.');
