import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {installWhisperCpp, downloadWhisperModel, transcribe} from '@remotion/install-whisper-cpp';

const input = path.resolve(process.argv[2] ?? '');
if (!/\.(m4a|mp3|wav)$/i.test(input) || !fs.existsSync(input)) throw new Error('Supply an existing M4A, MP3 or WAV file.');
const analysis = path.join(path.dirname(input), 'analysis');
fs.mkdirSync(analysis, {recursive: true});
fs.mkdirSync('tools', {recursive: true});
const whisperPath = path.resolve('tools/whisper');
const modelFolder = path.resolve('tools/models');
fs.mkdirSync(modelFolder, {recursive:true});
const whisperCppVersion = '1.5.5';
const binaries = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc');
const probe = JSON.parse(execFileSync(path.join(binaries, 'ffprobe.exe'), ['-v','error','-show_format','-show_streams','-of','json',input], {encoding:'utf8'}));
const sourceSha256 = crypto.createHash('sha256').update(fs.readFileSync(input)).digest('hex');
const metadataFile=path.join(analysis,'audio-metadata.json');
if(fs.existsSync(metadataFile)&&JSON.parse(fs.readFileSync(metadataFile)).sourceSha256!==sourceSha256)throw new Error('Audio changed since analysis. Preserve the prior analysis and use a new analysis directory before transcribing.');
fs.writeFileSync(path.join(analysis,'audio-metadata.json'), JSON.stringify({source:path.relative(process.cwd(),input),sourceSha256,durationSeconds:Number(probe.format.duration),fps:30,durationInFrames:Math.ceil(Number(probe.format.duration)*30),probe},null,2));
await installWhisperCpp({to:whisperPath,version:whisperCppVersion,printOutput:true});
await downloadWhisperModel({model:'small',folder:modelFolder,printOutput:true});
const wav = path.join(analysis,'transcription-16khz.wav');
if (!fs.existsSync(wav)) execFileSync(path.join(binaries,'ffmpeg.exe'),['-v','error','-n','-i',input,'-vn','-ar','16000','-ac','1','-c:a','pcm_s16le',wav],{stdio:'inherit'});
const output = path.join(path.dirname(input),'transcription.json');
if(fs.existsSync(output)&&JSON.parse(fs.readFileSync(output)).sourceSha256!==sourceSha256)throw new Error('Existing transcription belongs to different audio; refusing stale reuse.');
if (!fs.existsSync(output)) {
 const result = await transcribe({inputPath:wav,whisperPath,whisperCppVersion,modelFolder,model:'small',language:'hi',translateToEnglish:false,tokenLevelTimestamps:false,tokensPerItem:80,printOutput:true,additionalArgs:['-t','8','-bs','1','-bo','1']});
 fs.writeFileSync(output,JSON.stringify({sourceSha256,whisperCppVersion,model:'small',alignment:'Whisper phrase timestamps; script remains authoritative',...result},null,2));
}
if (crypto.createHash('sha256').update(fs.readFileSync(input)).digest('hex') !== sourceSha256) throw new Error('Original audio changed.');
console.log('Transcription complete:',output);
