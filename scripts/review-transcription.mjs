import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {transcribe} from '@remotion/install-whisper-cpp';
const root='videos/how-google-pay-transfers-money-in-seconds';
for(const [name,start,duration] of [['balances',213,23],['settlement',345,22]]){
 const wav=path.resolve(root,`analysis/review-${name}.wav`);
 execFileSync(path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'),['-v','error','-y','-ss',String(start),'-i',path.resolve(root,'voiceover.m4a'),'-t',String(duration),'-ar','16000','-ac','1','-c:a','pcm_s16le',wav]);
 const result=await transcribe({inputPath:wav,whisperPath:path.resolve('tools/whisper'),whisperCppVersion:'1.5.5',modelFolder:path.resolve('tools/models'),model:'small',language:'hi',translateToEnglish:false,tokenLevelTimestamps:false,tokensPerItem:100,printOutput:true,additionalArgs:['-t','6','-bs','5','-bo','5']});
 fs.writeFileSync(path.resolve(root,`analysis/review-${name}-unprompted.json`),JSON.stringify({sourceOffsetSeconds:start,...result},null,2));
}
